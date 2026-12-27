import { PROJECTS } from "@/lib/projects";
import { RESUME_PDF } from "@/lib/resume";
import { SOCIAL } from "@/lib/site";

/* What the search panel (components/Palette.tsx, Ctrl+K) can find, and how it ranks it.
   Only things a visitor is meant to find are in here: the hidden features are not. `words` are
   the other things a person might type for the same thing ("cv" for the resume, "price" for the
   estimator). Searching a skill ("playwright") finds the projects that used it, because each
   project's tech chips are part of its words. */

export type Act =
  | { t: "go"; href: string }
  | { t: "ext"; href: string }
  | { t: "mail"; href: string }
  | { t: "ui"; id: "theme" | "tour" | "access" | "copy" | "resume" | "doodle" | "dissolve" | "look" | "install" | "portrait" };

export type GroupName = "Page" | "Project" | "Action" | "Link";

export interface Item {
  id: string;
  group: GroupName;
  title: string;
  hint: string;
  words: string;
  act: Act;
}

const page = (id: string, title: string, hint: string, href: string, words: string): Item => ({ id, group: "Page", title, hint, words, act: { t: "go", href } });

export const ITEMS: Item[] = [
  page("home", "Home", "The 3D face and the five doors", "/", "start landing main avatar face"),
  page("about", "About", "Story, toolkit and journey", "/about", "bio story skills toolkit journey education experience background who react next.js typescript"),
  page("projects", "Projects", "Six featured projects with case studies", "/projects", "work portfolio case studies featured built"),
  page("all", "All projects", "Every repository in a 3D carousel", "/projects/all", "repos github repositories carousel code"),
  page("tesseract", "Tesseract: projects in 4D", "The projects as the cells of a 4D cube you can turn (a prototype)", "/labs/tesseract", "tesseract 4d four dimensional fourth dimension hypercube cube lab labs prototype experiment 3d turn drag projects"),
  page("boutique", "Satti Dior: a walkable perfume boutique", "A made-up 3D perfume shop to walk through (a demo)", "/labs/boutique", "boutique perfume fragrance scent shop store luxury satti dior cologne bottle bottles 3d walk walkable blender demo lab labs lounge counter"),
  page("racer", "Satti Racer: a 3D race in Islamabad", "Race on the real street map of Islamabad, or in a mountain valley", "/labs/racer", "satti racer race racing car cars game play 3d islamabad centaurus metro pakistan margalla mountain valley drive driving"),
  page("resume", "Resume", "Printable, with a PDF", "/resume", "cv curriculum vitae experience print"),
  page("certificates", "Certificates and internships", "Courses, internship letters and recognition, with proof", "/certificates", "certificate certificates certification certifications certified credential credentials internship internships letter course courses training award recognition ambassador anthropic claude code aspire leaders harvard digiskills freelancing video editing elements ai helsinki zong developershub apexify apexcify pte pakistan"),
  page("tools", "Tools and services", "Everything in one place: free tools, services, open source", "/tools", "tools toolbox hub free utilities services everything all list menu overview site check health llmcheck ai testing hiring"),
  page("tldr", "TL;DR", "The whole portfolio on one screen", "/tldr", "tldr short summary overview brief quick version thirty seconds"),
  page("hire", "Hire me", "Job-fit check, call times, estimate", "/hire", "hiring job recruit employ work with remote"),
  page("fit", "Job-fit check", "Paste a job description, see the match", "/hire#fit", "job description match skills check requirements"),
  page("call", "Find a call time", "A time that works in your zone", "/hire#call", "meeting book schedule time zone calendar interview availability"),
  page("estimate", "Project estimate", "A rough timeline for your project", "/hire#estimate", "price cost quote timeline how long budget"),
  page("tldr-ur", "TL;DR in Urdu", "The short version, in Urdu (اردو)", "/ur/tldr", "urdu اردو tldr short summary language translation pakistan"),
  page("hire-ur", "Hire me in Urdu", "The three hiring tools, in Urdu (اردو)", "/ur/hire", "urdu اردو hire hiring job fit call estimate language translation pakistan"),
  page("services", "Services", "Five fixed-scope offers, no surprises", "/services", "services offers hire freelance work with me audit test automation playwright website nextjs automation n8n quote price scope"),
  page("sitecheck", "Website health check", "Paste an address, get a score and fixes", "/tools/site-check", "tool site website check audit scan seo security headers speed accessibility broken links lighthouse health free"),
  page("sitesolar", "Website solar system", "The health check as a live 3D solar system", "/tools/site-solar", "tool site website check audit scan 3d solar system planets space satellite storm seo security speed accessibility links health free"),
  page("llmcheck", "llmcheck: test an AI feature", "An open-source test runner for chatbots and assistants", "/tools/llmcheck", "llm ai test testing chatbot assistant evaluation eval quality prompt injection flaky ci qa python"),
  page("race", "MINI MAYHEM (racing game)", "Tiny cars. Massive egos. A 3D race you can play", "/mini-mayhem", "game play race racing cars drive driving arcade fun 3d bridge island"),
  page("qa", "QA challenge", "Break this checkout", "/qa-challenge", "game bug test checkout break tester quality"),
  page("brief", "Send a project brief", "Tell him what you need", "/contact-me", "contact message email form inquiry hire write"),
  page("nokia", "The phone", "Pick up a Nokia, iPhone, Pixel or Nothing", "/contact", "contact nokia iphone pixel phone snake call"),
  page("privacy", "Privacy", "What this site keeps, measures and shares", "/privacy", "privacy data cookies analytics tracking gdpr stored policy ads consent camera voice message"),
  // the explainer pages (docs/SEO-PAGES.md): hubs first, then each page, so a search for "hsts" or "flaky" finds the one that explains it
  page("guides", "Website health check guides", "What each of the 36 checks means and how to fix it", "/guides", "guides explain checks meaning how to fix seo security accessibility performance score sitepulse"),
  page("g-title", "Title tag and meta description length", "Guide: how long, and what search shows", "/guides/title-tag-and-meta-description-length", "seo title meta description length characters snippet truncated search results"),
  page("g-alt", "Image alt text, form labels and link names", "Guide: the names a screen reader reads", "/guides/image-alt-text-form-labels-and-link-names", "alt text image form label link name accessibility a11y screen reader aria"),
  page("g-h1", "One h1, heading order and the main landmark", "Guide: the structure of a page", "/guides/one-h1-heading-order-and-main-landmark", "h1 heading headings order main landmark accessibility structure outline"),
  page("g-head", "Viewport, canonical, language, Open Graph and favicon tags", "Guide: the tags in the head of a page", "/guides/viewport-canonical-lang-open-graph-and-favicon-tags", "viewport canonical lang language open graph og twitter social favicon zoom meta tags head"),
  page("g-index", "Page not indexed: robots.txt, sitemap and noindex", "Guide: why a search engine does not list a page", "/guides/page-not-indexed-robots-txt-sitemap-and-noindex", "indexing indexed noindex robots sitemap status code crawl search console not showing google"),
  page("g-jsonld", "JSON-LD structured data errors", "Guide: the markup search engines read", "/guides/json-ld-structured-data-errors", "json-ld jsonld schema structured data rich results markup errors"),
  page("g-links", "What counts as a broken link", "Guide: how the checker decides", "/guides/what-counts-as-a-broken-link", "broken links 404 dead links status redirect check"),
  page("g-speed", "Slow server response, compression and redirect chains", "Guide: the speed hints", "/guides/slow-server-response-compression-and-redirect-chains", "ttfb slow server response compression gzip brotli html size redirects redirect chain performance speed"),
  page("g-https", "HTTPS redirect, HSTS and mixed content", "Guide: a secure connection", "/guides/https-redirect-hsts-and-mixed-content", "https ssl tls hsts redirect mixed content http security certificate"),
  page("g-headers", "Security headers and cookie flags", "Guide: nosniff, framing, referrer, cookies", "/guides/security-headers-and-cookie-flags", "security headers nosniff x-frame-options clickjacking referrer permissions policy server cookies secure httponly samesite"),
  page("g-csp", "Content-Security-Policy and unsafe-inline", "Guide: what a policy allows", "/guides/content-security-policy-unsafe-inline-and-nonces", "csp content security policy unsafe-inline nonce hash script xss"),
  page("glossary", "QA glossary", "Testing terms explained with real examples", "/glossary", "glossary terms definitions testing qa words meaning"),
  page("t-regression", "Regression testing", "QA glossary: re-run checks after every change", "/glossary/regression-testing", "regression test testing glossary qa definition rerun retest suite"),
  page("t-boundary", "Boundary value analysis", "QA glossary: test at the edges", "/glossary/boundary-value-analysis", "boundary values edge cases limits min max glossary qa testing"),
  page("t-offbyone", "Off-by-one error", "QA glossary: wrong by exactly one", "/glossary/off-by-one-error", "off by one error bug fencepost greater than or equal glossary qa"),
  page("t-coupon", "Coupon stacking bug", "QA glossary: a one-time code that works again and again", "/glossary/coupon-stacking-bug", "coupon stacking discount code promo apply twice business logic bug glossary qa"),
  page("t-emailplus", "Email validation (the plus sign bug)", "QA glossary: a valid address rejected", "/glossary/email-plus-sign-validation", "email validation plus sign regex valid address rejected jane+shop glossary qa"),
  page("t-card", "Card number validation (Luhn check)", "QA glossary: what a card field should check", "/glossary/card-number-validation", "card number validation luhn algorithm check digit credit card field glossary qa"),
  page("t-double", "Double-submit bug", "QA glossary: two orders from one click", "/glossary/double-submit-bug", "double submit click twice duplicate order payment idempotent glossary qa bug"),
  page("t-visual", "Visual regression testing", "QA glossary: compare screenshots", "/glossary/visual-regression-testing", "visual regression screenshot baseline diff pixel threshold glossary qa testing"),
  page("t-flaky", "Flaky test", "QA glossary: passes and fails at random", "/glossary/flaky-test", "flaky flake flakiness test random intermittent retry glossary qa ai llm"),
  page("s-audit", "Website health audit", "A written, ranked list of fixes for your site", "/services/website-health-audit", "audit website health review seo security speed accessibility report fixes service hire"),
  page("s-tests", "Playwright test automation", "Automated tests that run on every push", "/services/playwright-test-automation", "playwright tests test automation qa ci e2e end to end regression service hire"),
  page("s-website", "Next.js marketing website", "A fast site of up to five pages", "/services/nextjs-marketing-website", "nextjs next.js react website marketing site build landing seo service hire"),
  page("s-automation", "n8n workflow automation", "Automate one repetitive workflow", "/services/n8n-workflow-automation", "n8n workflow automation automate integration api ai service hire"),
  page("s-ai", "AI feature quality testing", "A test suite for a chatbot or assistant", "/services/ai-feature-quality-testing", "ai llm chatbot assistant quality testing llmcheck evals evaluation prompt injection service hire"),
  ...PROJECTS.map((p): Item => ({
    id: `p-${p.slug}`,
    group: "Project",
    title: p.title,
    hint: `${p.kind} (${p.status})`,
    words: `${p.chips.join(" ")} ${p.kind} ${p.status} ${p.year} case study`,
    act: { t: "go", href: `/projects/${p.slug}` },
  })),
  { id: "theme", group: "Action", title: "Switch dark or light mode", hint: "Changes the whole site", words: "dark light mode night day theme colours", act: { t: "ui", id: "theme" } },
  { id: "tour", group: "Action", title: "Take the 60-second tour", hint: "A guided walk around the site", words: "walk guide show me around intro demo", act: { t: "ui", id: "tour" } },
  { id: "access", group: "Action", title: "Reading and access options", hint: "Bigger text, easy-read font, contrast, calm mode", words: "accessibility text size font contrast calm reduce motion read aloud dyslexia", act: { t: "ui", id: "access" } },
  { id: "doodle", group: "Action", title: "Doodle with the cursor", hint: "Hold D and move the mouse", words: "draw paint pen ink sketch play fun", act: { t: "ui", id: "doodle" } },
  { id: "portrait", group: "Action", title: "Get drawn: your portrait in ink", hint: "Five cursors draw your face live. Stays on your device", words: "portrait draw me face selfie camera photo sketch ink card avatar share fun", act: { t: "ui", id: "portrait" } },
  { id: "dissolve", group: "Action", title: "Shatter Zaka into particles", hint: "The home page head, in tens of thousands of dots", words: "face head particles explode dissolve disintegrate magic fun 3d", act: { t: "ui", id: "dissolve" } },
  { id: "look", group: "Action", title: "Change how Zaka's head looks", hint: "Gold, hologram, thermal, X-ray, cartoon", words: "face head scan look gold thermal xray hologram toon cartoon filter fun 3d", act: { t: "ui", id: "look" } },
  { id: "install", group: "Action", title: "Install as an app (works offline)", hint: "Keep a copy on this device", words: "download app pwa offline home screen desktop phone save install no internet", act: { t: "ui", id: "install" } },
  { id: "copy", group: "Action", title: "Copy a link to this page", hint: "For sharing", words: "share url address clipboard", act: { t: "ui", id: "copy" } },
  { id: "pdf", group: "Action", title: "Download the resume (PDF)", hint: RESUME_PDF.replace("/", ""), words: "cv download pdf file", act: { t: "ui", id: "resume" } },
  { id: "github", group: "Link", title: "GitHub", hint: "github.com/zaka337", words: "code repos source", act: { t: "ext", href: SOCIAL.github } },
  { id: "linkedin", group: "Link", title: "LinkedIn", hint: "Profile", words: "profile network career", act: { t: "ext", href: SOCIAL.linkedin } },
  { id: "instagram", group: "Link", title: "Instagram", hint: "@notxzaka", words: "social photos", act: { t: "ext", href: SOCIAL.instagram } },
  { id: "email", group: "Link", title: "Email", hint: SOCIAL.email, words: "mail message write contact", act: { t: "mail", href: `mailto:${SOCIAL.email}` } },
  { id: "whatsapp", group: "Link", title: "WhatsApp", hint: "Start a chat", words: "chat message text", act: { t: "ext", href: "/whatsapp" } },
];

/* What shows before anything is typed */
export const SUGGESTED = ["about", "projects", "tools", "hire", "resume", "brief", "tour", "theme"];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#.\s-]/g, " ").replace(/\s+/g, " ").trim();

/** Edit distance up to 1 (substitution, insertion, deletion): enough to forgive one typo */
function near(a: string, b: string) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

const prepared = ITEMS.map((it) => {
  const title = norm(it.title);
  return { it, title, titleWords: title.split(" "), words: norm(it.words), wordList: norm(it.words).split(" "), hint: norm(it.hint) };
});

function scoreToken(p: (typeof prepared)[number], t: string): number {
  let best = 0;
  if (p.title.startsWith(t)) best = 100;
  else if (p.titleWords.some((w) => w.startsWith(t))) best = 80;
  else if (p.title.includes(t)) best = 55;
  if (best < 45 && p.wordList.some((w) => w.startsWith(t))) best = Math.max(best, 45);
  if (best < 25 && p.words.includes(t)) best = Math.max(best, 25);
  if (best < 15 && p.hint.includes(t)) best = Math.max(best, 15);
  if (!best && t.length >= 5 && (p.titleWords.some((w) => near(t, w)) || p.wordList.some((w) => near(t, w)))) best = 20;
  return best;
}

/** Items matching every word of the query, best first. An empty query gives the suggestions. */
export function search(query: string, limit = 12): Item[] {
  const q = norm(query);
  if (!q) return SUGGESTED.map((id) => ITEMS.find((i) => i.id === id)!).filter(Boolean);
  const tokens = q.split(" ");
  const scored: { it: Item; s: number; i: number }[] = [];
  prepared.forEach((p, i) => {
    let total = 0;
    for (const t of tokens) {
      const s = scoreToken(p, t);
      if (!s) return;
      total += s;
    }
    scored.push({ it: p.it, s: total, i });
  });
  scored.sort((a, b) => b.s - a.s || a.i - b.i);
  return scored.slice(0, limit).map((x) => x.it);
}
