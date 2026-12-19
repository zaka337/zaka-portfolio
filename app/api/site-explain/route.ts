import { CHECKS } from "@/lib/sitepulse/checks";

/* The AI half of /tools/site-solar: explains the findings of one planet (one category of checks) in plain words.

   The OpenAI key lives only here, in the server environment (OPENAI_API_KEY). It is never sent to the browser, and without
   it this route says "disabled" and the page shows no AI button at all.

   Cost and abuse limits, because every call is paid for by the site owner:
   - The browser sends only check ids and their status. The text of the prompt is built here from the scanner's own titles,
     so nobody can use this route as a free chatbot or smuggle instructions in (nothing the visitor types reaches the model).
   - The same set of findings is answered from memory, so a popular result costs one call, not many.
   - A small per-visitor limit, and a daily cap on paid calls for the whole instance (AI_DAILY_CAP, default 100).
   - Short answers only (max_completion_tokens), a cheap model (OPENAI_MODEL, default gpt-4o-mini), one request, a timeout.
   Same-origin only. Nothing is stored or logged but counts. Limits are per server instance (best effort, like the other routes). */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";
const DAILY_CAP = Math.max(0, Number(process.env.AI_DAILY_CAP ?? 100) || 0);
const PER_VISITOR = 4; // calls per hour
const WINDOW_MS = 60 * 60 * 1000;
const MAX_ITEMS = 14;

const json = (body: Record<string, unknown>, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return recent.length > PER_VISITOR;
}

let day = "";
let spent = 0;
const cache = new Map<string, string>();

const CATEGORY = new Set(["performance", "accessibility", "security", "seo", "links"]);
const BYID = new Map(CHECKS.map((c) => [c.id, c]));

export async function GET() {
  return json({ enabled: Boolean(process.env.OPENAI_API_KEY) && DAILY_CAP > 0 });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return json({ error: "forbidden" }, 403);

  const key = process.env.OPENAI_API_KEY;
  if (!key || DAILY_CAP === 0) return json({ error: "disabled", message: "The plain-words explanation is not switched on." }, 404);

  let body: { category?: unknown; items?: unknown };
  try { body = await request.json(); } catch { return json({ error: "invalid" }, 400); }
  const category = typeof body.category === "string" ? body.category : "";
  if (!CATEGORY.has(category) || !Array.isArray(body.items)) return json({ error: "invalid" }, 400);

  // only known checks of that category, only warnings and failures, each at most once
  const seen = new Set<string>();
  const lines: string[] = [];
  for (const it of body.items.slice(0, 40)) {
    const id = typeof it?.id === "string" ? it.id : "";
    const status = it?.status === "fail" ? "FAIL" : it?.status === "warn" ? "IMPROVE" : "";
    const def = BYID.get(id);
    if (!def || def.category !== category || !status || seen.has(id)) continue;
    seen.add(id);
    lines.push(`${def.title}: ${status}`);
    if (lines.length >= MAX_ITEMS) break;
  }
  if (!lines.length) return json({ error: "nothing", message: "There is nothing to explain here." }, 400);
  lines.sort();

  const memo = `${category}|${lines.join("|")}`;
  const known = cache.get(memo);
  if (known) return json({ ok: true, text: known, cached: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return json({ error: "rate_limited", message: "That is a lot of explanations in a short time. Please try again later." }, 429);

  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) { day = today; spent = 0; }
  if (spent >= DAILY_CAP) return json({ error: "cap", message: "The explanations are used up for today. The fixes in the list are still right there." }, 503);
  spent++;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify({
        model: MODEL,
        max_completion_tokens: 380,
        messages: [
          {
            role: "system",
            content:
              "You explain automatic website health-check findings to the owner of a small business who is not technical. " +
              "For each finding give: what it means in one plain sentence, why it matters, and the one concrete thing to ask a developer to do. " +
              "Put the most important finding first. Keep the whole answer under 170 words. Plain text only: no markdown, no headings, no lists with symbols; separate findings with a blank line. " +
              "These are automatic checks that read the page's HTML and headers, so never say the site is definitely insecure or inaccessible; say what the check found. Do not invent details about the site.",
          },
          { role: "user", content: `Category: ${category}\nFindings:\n${lines.join("\n")}` },
        ],
      }),
    });
    if (!res.ok) {
      console.error("site-explain: upstream status", res.status);
      return json({ error: "upstream", message: "The explanation service did not answer. Please try again later." }, 502);
    }
    const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const text = data.choices?.[0]?.message?.content?.trim().slice(0, 2000);
    if (!text) return json({ error: "upstream", message: "The explanation came back empty. Please try again." }, 502);
    if (cache.size > 200) cache.clear();
    cache.set(memo, text);
    return json({ ok: true, text });
  } catch (e) {
    console.error("site-explain: failed", e instanceof Error ? e.name : "error");
    return json({ error: "failed", message: "The explanation could not be made right now. Please try again later." }, 502);
  }
}
