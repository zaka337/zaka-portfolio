import {
  AREAS, BRAND, FAMILIES, INTENSITY_WORDS, MOODS, PRODUCTS, SILLAGE_WORDS, bagTotal, byKey, hoursText, money, priceOf, recommend,
  type AreaId, type BagLine, type BottleKey, type FamilyId, type Intensity, type MoodId, type Product,
} from "./boutique-data";

/* The owner's conversation: a scripted, deterministic dialogue engine. No AI service, no network. Every fact (names, notes, hours, prices, sizes, which
   wall a fragrance is on) comes from the catalogue in boutique-data.ts, and where the catalogue has nothing (stock, sales figures, the exact
   shelf), he says so instead of guessing. It knows nothing about 3D or animation: a reply lists what he SAYS and what he DOES as plain actions,
   and the engine decides how to move (components/boutique/engine/owner.ts). */

export type Action =
  | { t: "point"; area: AreaId | "station" | "checkout" }
  | { t: "present"; key: BottleKey }
  | { t: "explain" }
  | { t: "smile" }
  | { t: "nod" }
  | { t: "openBag" }
  | { t: "station" }
  | { t: "add"; key: BottleKey; ml: number };

export interface Reply { lines: string[]; actions: Action[]; suggestions: string[]; /** the products the reply is about, in order */ keys: BottleKey[] }

/** What the shop tells the dialogue about the moment: what the visitor is looking at, where they stand, what is in the bag. */
export interface Ctx { nearKey: BottleKey | null; area: string | null; bag: BagLine[] }

export interface Memory {
  focus: BottleKey | null;                         // the fragrance we are talking about
  shown: BottleKey[];                              // what he has already suggested (so he does not repeat himself)
  families: FamilyId[]; mood: MoodId | null; intensity: Intensity | null; budget: number | null; gift: boolean;
  turns: number;
}
export const newMemory = (): Memory => ({ focus: null, shown: [], families: [], mood: null, intensity: null, budget: null, gift: false, turns: 0 });

export const GREETING = `Welcome to ${BRAND}! It's a pleasure to have you here. Take your time exploring our fragrance collection. If you need any assistance, I'm right here.`;
export const FIRST_SUGGESTIONS = ["Something fresh for every day", "A fragrance for the evening", "Tell me about this one", "Where are the woody ones?", "A gift for someone"];

const norm = (s: string) => " " + s.toLowerCase().replace(/[^a-z0-9$'. ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
const has = (t: string, ...w: string[]) => w.some((x) => (/[^a-z]/.test(x) ? t.includes(x) : t.includes(" " + x + " ")));
const list = (a: string[]) => (a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
const areaOf = (p: Product) => AREAS[p.area].name;
const fam = (id: FamilyId) => FAMILIES.find((f) => f.id === id)!.name.toLowerCase();
const from = (p: Product) => money(p.sizes[0].price);
const reply = (lines: string[], o: Partial<Reply> = {}): Reply => ({ lines, actions: o.actions ?? [], suggestions: o.suggestions ?? [], keys: o.keys ?? [] });

/** The fragrance a name in the text points at: the full name, then a distinctive word of it ("obsidian", "ribbon"), then "No. 7". */
function named(t: string): Product[] {
  const hit: Product[] = [];
  for (const p of PRODUCTS) {
    const words = p.name.toLowerCase().split(" ");
    if (t.includes(" " + p.name.toLowerCase() + " ") || words.some((w) => w.length > 4 && t.includes(" " + w + " ")) || t.includes(` no ${Number(p.key.slice(1))} `) || t.includes(` ${p.key.toLowerCase()} `)) hit.push(p);
  }
  return hit;
}

const FAMILY_WORDS: [FamilyId, string[]][] = [
  ["fresh", ["fresh", "citrus", "clean", "cool", "aquatic", "marine", "ocean", "sea", "fresher"]],
  ["floral", ["floral", "flower", "flowers", "rose", "jasmine", "petal", "feminine"]],
  ["woody", ["woody", "woods", "wood", "cedar", "vetiver", "smoky", "smoke", "dark", "masculine"]],
  ["amber", ["amber", "sweet", "vanilla", "warm", "spicy", "spice", "gourmand", "cosy", "cozy"]],
  ["green", ["green", "herbal", "herb", "leafy", "grass", "natural"]],
];
const MOOD_WORDS: [MoodId, string[]][] = [
  ["morning", ["morning", "breakfast", "start the day"]],
  ["day", ["everyday", "every day", "daily", "daytime", "day", "office", "work", "casual", "summer", "spring"]],
  ["evening", ["evening", "night", "dinner", "date", "winter", "autumn", "cold"]],
  ["occasion", ["occasion", "wedding", "party", "special", "event", "celebration", "formal"]],
];

function learn(m: Memory, t: string) {
  for (const [id, ws] of FAMILY_WORDS) if (ws.some((w) => t.includes(` ${w} `) || t.includes(` ${w}y `))) { if (!m.families.includes(id)) m.families.push(id); }
  for (const [id, ws] of MOOD_WORDS) if (ws.some((w) => t.includes(` ${w} `))) m.mood = id;
  if (has(t, "strong", "rich", "intense", "long lasting", "long-lasting", "lasting", "lasts", "powerful", "bold", "luxurious", "distinctive", "unique", "special")) m.intensity = "rich";
  else if (has(t, "light", "subtle", "soft", "gentle", "delicate")) m.intensity = "light";
  else if (has(t, "moderate", "medium", "balanced")) m.intensity = "medium";
  const b = t.match(/(?:under|below|less than|up to|max(?:imum)?|within|budget(?: is| of)?|around)\s*\$?\s*(\d{2,5})/) || t.match(/\$\s*(\d{2,5})/);
  if (b) m.budget = Number(b[1]);
  if (has(t, "gift", "present for", "for my wife", "for my husband", "for my mother", "for my mom", "for my father", "birthday", "anniversary")) m.gift = true;
}

function pickMatches(m: Memory, avoid: BottleKey[] = []): { product: Product; why: string[] }[] {
  const ms = recommend({ families: m.families, mood: m.mood, intensity: m.intensity })
    .filter((x) => m.budget === null || x.product.sizes[0].price <= m.budget);
  if (!m.families.length && !m.mood && !m.intensity) return [];
  if (m.families.length) { const f = ms.filter((x) => m.families.includes(x.product.family)); if (f.length) ms.splice(0, ms.length, ...f); }
  const fresh = ms.filter((x) => !avoid.includes(x.product.key));
  return (fresh.length ? fresh : ms).slice(0, 3);
}

function recLines(m: Memory, ms: { product: Product; why: string[] }[]): Reply {
  const [first, ...rest] = ms;
  const lines = [
    ms.length === 1 ? `For that, I would start with ${first.product.name}.` : `For that, I have ${ms.length} I would show you, ${first.product.name} first.`,
    `${first.product.name}: ${first.product.line.replace(/\.$/, "")}. ${first.why.length ? "It fits because it is " + list(first.why) + "." : ""} ${first.product.sub}, from ${from(first.product)}.`.replace(/\s+/g, " "),
  ];
  if (rest.length) lines.push(`Then there is ${list(rest.map((x) => x.product.name))}${rest.length === 1 ? ", a close second" : ""}.`);
  lines.push("Shall I bring one to the counter so you can have a closer look?");
  m.shown.push(...ms.map((x) => x.product.key));
  m.focus = first.product.key;
  return reply(lines, { actions: [{ t: "present", key: first.product.key }, { t: "explain" }], suggestions: ["Yes, show me " + first.product.name, "Something longer lasting", "Something lighter", "Compare the first two"], keys: ms.map((x) => x.product.key) });
}

function describe(p: Product): Reply {
  return reply([
    `${p.name}. ${p.line}`,
    `${p.story}`,
    `Top notes are ${list(p.notes.top)}, the heart is ${list(p.notes.heart)}, and the base is ${list(p.notes.base)}.`,
  ], { actions: [{ t: "present", key: p.key }, { t: "explain" }], suggestions: ["How long does it last?", "What does it cost?", "Add it to my bag", "Something similar"], keys: [p.key] });
}

function productQuestion(t: string, p: Product): Reply | null {
  if (has(t, "note", "notes", "ingredient", "made of", "smell like", "smells like", "scent like", "what is in")) {
    return reply([`${p.name} opens with ${list(p.notes.top)}. The heart is ${list(p.notes.heart)}, and it dries down to ${list(p.notes.base)}.`, "I can only describe it in words, of course. A website cannot let you smell it."], { actions: [{ t: "explain" }], keys: [p.key], suggestions: ["How long does it last?", "Is it good for summer?", "Add it to my bag"] });
  }
  if (has(t, "how long", "last", "longevity", "stay on", "long lasting", "long-lasting", "sillage", "project", "strong")) {
    return reply([`${p.name} tends to last ${hoursText(p.hours)} on skin. Its sillage is ${SILLAGE_WORDS[p.sillage]}, and it has a ${INTENSITY_WORDS[p.intensity].toLowerCase()} strength.`, "That is how we describe it in the shop. Skin and weather change everything, so treat it as a guide."], { actions: [{ t: "explain" }], keys: [p.key], suggestions: ["What does it cost?", "Add it to my bag", "Something similar"] });
  }
  if (has(t, "summer", "hot", "heat", "winter", "cold", "season", "weather", "when to wear", "occasion", "wear it")) {
    const moods = p.moods.map((id) => MOODS.find((m) => m.id === id)!.name.toLowerCase());
    return reply([`I would reach for ${p.name} for ${list(moods)}.`, p.family === "fresh" || p.family === "green" ? "Its character is light and bright, so warm weather suits it." : p.intensity === "rich" ? "It is a rich one: it wears best in cooler weather or in the evening." : "It sits in the middle: easy to wear through the year."], { actions: [{ t: "explain" }], keys: [p.key], suggestions: ["Add it to my bag", "Something fresher", "What does it cost?"] });
  }
  if (has(t, "size", "sizes", "ml", "bigger", "smaller", "another size", "bottle size")) {
    return reply([p.sizes.length === 1 ? `${p.name} comes in one size only: ${p.sizes[0].ml} ml, ${money(p.sizes[0].price)}.` : `${p.name} comes in ${list(p.sizes.map((s) => `${s.ml} ml at ${money(s.price)}`))}.`], { keys: [p.key], suggestions: ["Add it to my bag", "Tell me about it"] });
  }
  if (has(t, "price", "cost", "how much", "expensive", "cheap", "afford", "$")) {
    return reply([p.sizes.length === 1 ? `${p.name} is ${money(p.sizes[0].price)} for the ${p.sizes[0].ml} ml.` : `${p.name} is ${list(p.sizes.map((s) => `${money(s.price)} for ${s.ml} ml`))}.`, "Remember this is a demo shop: nothing is really for sale."], { keys: [p.key], suggestions: ["Add it to my bag", "Something cheaper", "Tell me about it"] });
  }
  if (has(t, "special", "story", "why", "unique", "about", "tell me", "explain", "describe", "what is", "what's")) return describe(p);
  return null;
}

/** One reply to what the visitor typed or chose. `m` is the conversation so far and is updated. */
export function respond(m: Memory, ctx: Ctx, text: string): Reply {
  const t = norm(text);
  m.turns++;
  const tNames = named(t);
  const pointer = has(t, "this one", "this perfume", "this fragrance", "this bottle", "this scent", "that one", "this", "it", "its");
  const subject: Product | undefined = tNames[0] ?? (pointer || has(t, "the first", "that") ? byKey(ctx.nearKey ?? m.focus ?? "") : undefined) ?? undefined;
  if (tNames[0]) m.focus = tNames[0].key;
  else if (ctx.nearKey && pointer && has(t, "this one", "this perfume", "this fragrance", "this bottle", "this scent", "this")) m.focus = ctx.nearKey;

  // goodbye, thanks
  if (has(t, "bye", "goodbye", "see you", "that's all", "thats all", "no thanks", "i'm done", "im done", "i am done", "done")) return reply(["Thank you for visiting. Come back any time, and take your time on the way out."], { actions: [{ t: "smile" }], suggestions: [] });
  if (has(t, "thank", "thanks", "cheers")) return reply(["My pleasure. Anything else I can help you find?"], { actions: [{ t: "smile" }], suggestions: ["Something for the evening", "Show me my bag", "Where is the checkout?"] });
  if (has(t, "hello", "hi", "hey", "salam", "assalam", "good morning", "good evening", "good afternoon")) return reply([`Hello, and welcome to ${BRAND}. Are you exploring the collection, or looking for something in particular?`], { actions: [{ t: "smile" }, { t: "nod" }], suggestions: FIRST_SUGGESTIONS });
  if (has(t, "who are you", "your name", "the owner", "who is this", "who runs")) return reply([`I am the owner of ${BRAND}, or at least the digital version of him. I look after the shop and I can talk you through any fragrance here.`, "I am a scripted guide, not an AI: I only know what is in our catalogue, and I will tell you when I do not know."], { actions: [{ t: "smile" }], suggestions: FIRST_SUGGESTIONS });
  if (has(t, "help", "what can you", "what do you do", "how does this work")) return reply(["I can recommend a fragrance for a mood or an occasion, tell you about any bottle, compare two, show you where things are, and put your choice in your bag. Try asking in your own words."], { actions: [{ t: "explain" }], suggestions: FIRST_SUGGESTIONS });

  // the bag and the till
  if (has(t, "add ", "put ", "i'll take", "ill take", "i will take", "i want to buy", "buy", "purchase", "i want this", "i'll have")) {
    const p = subject ?? byKey(m.focus ?? "");
    if (!p) return reply(["Which fragrance would you like? Tell me a name, or look at a bottle and say \"add this\"."], { suggestions: FIRST_SUGGESTIONS });
    const ml = p.sizes.length > 1 ? p.sizes[1].ml : p.sizes[0].ml;
    m.focus = p.key;
    const buy = has(t, "buy", "purchase", "checkout", "check out");
    return reply([`Good choice. I have put ${p.name} (${ml} ml, ${money(priceOf(p.key, ml))}) in your bag.`, buy ? "I will open the bag for you. It is a demo checkout: no payment is taken and nothing is ever sent." : "Would you like to carry on looking, or open your bag?"], { actions: [{ t: "add", key: p.key, ml }, { t: "smile" }, ...(buy ? [{ t: "openBag" } as Action] : [])], keys: [p.key], suggestions: ["Show me my bag", "Something else for a friend", "I am done"] });
  }
  if (has(t, "my bag", "show bag", "the bag", "basket", "cart", "checkout", "check out", "pay", "the till", "total")) {
    if (has(t, "where")) return reply(["The till is right here, at the counter. I will open your bag."], { actions: [{ t: "point", area: "checkout" }, { t: "openBag" }] });
    const n = ctx.bag.reduce((s, l) => s + l.qty, 0);
    return reply([n ? `You have ${n} ${n === 1 ? "item" : "items"} in your bag, ${money(bagTotal(ctx.bag))} in all. Opening it now. It is a demo checkout, so no payment is taken.` : "Your bag is empty at the moment. Opening it anyway, in case you want to check."], { actions: [{ t: "openBag" }] });
  }
  if (has(t, "stock", "available", "availability", "in stock", "do you have it", "sold out", "left")) return reply(["I do not have stock information in front of me, so I will not promise a number. I can tell you the sizes and prices we list."], { actions: [{ t: "explain" }], suggestions: ["What sizes are there?", "What does it cost?"] });
  if (has(t, "popular", "best seller", "bestseller", "best selling", "most sold", "favourite", "favorite", "top pick")) {
    return reply(["I do not keep sales figures, so I will not claim a bestseller. If you want my own pick of something distinctive, it is Velour Crown, the collector's edition.", "For the newest bottles, look at the New Arrivals wall."], { actions: [{ t: "present", key: "B10" }, { t: "explain" }], keys: ["B10"], suggestions: ["Tell me about Velour Crown", "Show me the new arrivals"] });
  }

  // where things are
  const wall = (id: AreaId, label: string) => {
    const ps = PRODUCTS.filter((p) => p.area === id).map((p) => p.name);
    return reply([`${AREAS[id].name} is ${label}. ${AREAS[id].blurb} You will find ${list(ps)} there.`], { actions: [{ t: "point", area: id }], keys: PRODUCTS.filter((p) => p.area === id).map((p) => p.key), suggestions: ["Recommend something there", "Where is the checkout?"] });
  };
  if (has(t, "where", "find", "section", "show me the", "which wall", "which side", "latest", "new arrival", "new arrivals", "just arrived", "newest")) {
    if (has(t, "new arrival", "new arrivals", "latest", "newest", "just arrived")) return wall("new", "the wall on your right, towards the back");
    if (has(t, "women", "women's", "womens", "for her", "her", "female", "ladies", "lady")) return wall("her", "the wall on your left, near the front");
    if (has(t, "men", "men's", "mens", "for him", "him", "male", "gentleman")) return wall("him", "the wall on your right, near the front");
    if (has(t, "unisex", "anyone", "everyone")) return wall("unisex", "the middle of the left wall");
    if (has(t, "exclusive", "collector", "rare", "limited")) return wall("exclusive", "the back of the left wall");
    if (has(t, "checkout", "till", "pay", "counter")) return reply(["You are standing at it. The till is on this counter."], { actions: [{ t: "point", area: "checkout" }] });
    if (has(t, "discover", "station", "finder", "quiz", "find me")) return reply(["The fragrance discovery station is by the entrance, on your left. It asks a few questions and suggests three."], { actions: [{ t: "point", area: "station" }, { t: "station" }] });
    learn(m, t);
    if (m.families.length) {
      const ps = PRODUCTS.filter((p) => m.families.includes(p.family));
      const where = [...new Set(ps.map((p) => areaOf(p)))];
      m.focus = ps[0]?.key ?? m.focus;
      return reply([ps.length === 1 ? `The ${fam(ps[0].family)} one is ${ps[0].name}, on the ${areaOf(ps[0])} wall.` : `Our ${list(m.families.map(fam))} fragrances are ${list(ps.map((p) => `${p.name} (${areaOf(p)})`))}.`, ps[0] ? `Let me show you ${ps[0].name}.` : ""].filter(Boolean), { actions: [{ t: "point", area: ps[0].area }, { t: "present", key: ps[0].key }], keys: ps.map((p) => p.key), suggestions: where.length ? ["Tell me about " + ps[0].name, "Something lighter"] : [] });
    }
    return reply(["The shop has five walls: For Her on the left near the front, For Him on the right, Unisex in the middle of the left wall, New Arrivals on the right towards the back, and Exclusive at the back left. The collector's table is in the centre. Which would you like?"], { actions: [{ t: "explain" }], suggestions: ["Show me the new arrivals", "Where are the women's fragrances?", "Where are the men's fragrances?"] });
  }

  // compare
  if (has(t, "compare", "difference between", "versus", " vs ", "which is better", "better than")) {
    const a = tNames[0] ?? byKey(m.focus ?? ""), b = tNames[1] ?? (a ? PRODUCTS.find((p) => p.key !== a.key && m.shown.includes(p.key)) : undefined);
    if (a && b) {
      return reply([`${a.name} is ${a.sub.toLowerCase()}: ${list(a.notes.top.slice(0, 2))} on top, lasting ${hoursText(a.hours)}, ${SILLAGE_WORDS[a.sillage]}, from ${from(a)}.`, `${b.name} is ${b.sub.toLowerCase()}: ${list(b.notes.top.slice(0, 2))} on top, lasting ${hoursText(b.hours)}, ${SILLAGE_WORDS[b.sillage]}, from ${from(b)}.`, `${a.intensity === b.intensity ? "They are the same strength" : `${a.name} is ${a.intensity} and ${b.name} is ${b.intensity}`}. Choose ${a.name} for ${list(a.moods.map((id) => id))} and ${b.name} for ${list(b.moods.map((id) => id))}.`], { actions: [{ t: "present", key: a.key }, { t: "explain" }], keys: [a.key, b.key], suggestions: ["Add " + a.name + " to my bag", "Add " + b.name + " to my bag"] });
    }
    return reply(["Which two would you like me to compare? Tell me two names, or ask about one first and then ask me to compare."], { suggestions: ["Compare Clear Hour and Obsidian Gate"] });
  }

  // similar, but different: relative to the fragrance in focus
  const focusP = byKey(m.focus ?? ctx.nearKey ?? "");
  if (focusP && has(t, "similar", "like this", "like it", "alternative", "another", "else", "fresher", "lighter", "stronger", "sweeter", "darker", "cheaper", "softer", "richer", "more")) {
    let want: Product[] = PRODUCTS.filter((p) => p.key !== focusP.key);
    let how = "close in character";
    if (has(t, "fresher", "lighter", "softer")) { want = want.filter((p) => p.family === "fresh" || p.family === "green" || p.intensity === "light"); how = "fresher and lighter"; }
    else if (has(t, "stronger", "richer", "darker")) { want = want.filter((p) => p.intensity === "rich" || p.sillage > focusP.sillage); how = "stronger"; }
    else if (has(t, "sweeter")) { want = want.filter((p) => p.family === "amber"); how = "sweeter"; }
    else if (has(t, "cheaper")) { want = want.filter((p) => p.sizes[0].price < focusP.sizes[0].price); how = "easier on the budget"; }
    else want = want.filter((p) => p.family === focusP.family || p.moods.some((x) => focusP.moods.includes(x)));
    want = want.sort((a, b) => (b.family === focusP.family ? 1 : 0) - (a.family === focusP.family ? 1 : 0) || Math.abs(a.hours[0] - focusP.hours[0]) - Math.abs(b.hours[0] - focusP.hours[0]));
    const alt = want.find((p) => !m.shown.includes(p.key)) ?? want[0];
    if (!alt) return reply([`I do not have anything ${how} than ${focusP.name} in this collection.`], { suggestions: ["Tell me about " + focusP.name] });
    m.shown.push(alt.key); m.focus = alt.key;
    return reply([`If you like ${focusP.name} but want something ${how}, try ${alt.name}.`, `${alt.line} It is ${alt.sub.toLowerCase()}, lasts ${hoursText(alt.hours)}, and starts at ${from(alt)}. ${alt.family === focusP.family ? "Same " + fam(alt.family) + " family." : `It moves from ${fam(focusP.family)} to ${fam(alt.family)}.`}`], { actions: [{ t: "present", key: alt.key }, { t: "explain" }], keys: [alt.key], suggestions: ["Tell me more", "Compare the two", "Add it to my bag"] });
  }

  // questions about a fragrance
  const asked = subject ?? byKey(m.focus ?? ctx.nearKey ?? "");
  if (!subject && asked) { const r = productQuestion(t, asked); if (r && !has(t, "tell me", "about", "explain", "describe")) return r; }
  if (subject) { const r = productQuestion(t, subject); if (r) { m.focus = subject.key; return r; } if (tNames[0]) return describe(subject); }
  if (!subject && has(t, "this one", "this perfume", "this fragrance", "this bottle", "that one", "tell me about it")) {
    return reply(["Which bottle do you mean? Pick one up with E, or tell me its name, and I will tell you all about it."], { suggestions: ["Tell me about Obsidian Gate", "Tell me about Clear Hour"] });
  }

  // recommendations from what they want
  const before = JSON.stringify([m.families, m.mood, m.intensity, m.budget, m.gift]);
  learn(m, t);
  const changed = JSON.stringify([m.families, m.mood, m.intensity, m.budget, m.gift]) !== before;
  if (changed || has(t, "recommend", "suggest", "looking for", "i need", "i want", "something", "what should", "what would")) {
    const ms = pickMatches(m, m.shown);
    if (ms.length) {
      const r = recLines(m, ms);
      if (m.gift) r.lines.unshift("A gift, lovely. I will keep it easy to like.");
      return r;
    }
    return reply(["Tell me a little more: fresh, floral, woody or warm? Everyday, evening or a special occasion? Light or long-lasting? And a budget if you have one."], { actions: [{ t: "explain" }], suggestions: ["Fresh and light", "Warm and rich for the evening", "A floral gift under $150"] });
  }

  return reply(["I am not sure I caught that. I can recommend a fragrance, tell you about a bottle, compare two, or show you where things are. What would you like?"], { actions: [{ t: "nod" }], suggestions: FIRST_SUGGESTIONS });
}
