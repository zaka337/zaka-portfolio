/* The shop's catalogue: ten invented fragrances for the demo boutique at /labs/boutique (docs/BOUTIQUE.md).
   Nothing here is sold. Every name, note list and price is made up for the demo; "Satti Dior" is the owner's chosen name for a FICTIONAL shop. A web page
   cannot show or play a smell, so the notes are descriptions in words, and the pages say so. */

export const BRAND = "Satti Dior";
export const BRAND_CAPS = "SATTI DIOR";
export const TAGLINE = "Maison de Parfum";
export const DEMO_LINE = "A fictional demo boutique made for this portfolio. Nothing is for sale and no payment is taken.";
export const SMELL_LINE = "Notes describe a fragrance in words. A website cannot let you smell it.";

export type BottleKey = "B01" | "B02" | "B03" | "B04" | "B05" | "B06" | "B07" | "B08" | "B09" | "B10";
export type FamilyId = "fresh" | "floral" | "woody" | "amber" | "green";
export type AreaId = "her" | "him" | "unisex" | "exclusive" | "new";
export type MoodId = "morning" | "day" | "evening" | "occasion";
export type Intensity = "light" | "medium" | "rich";

export interface Family { id: FamilyId; name: string; blurb: string; typical: string[] }
export interface Size { ml: number; price: number }
export interface Product {
  key: BottleKey;
  id: string;
  name: string;
  line: string;
  area: AreaId;
  family: FamilyId;
  sub: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  hours: [number, number];        // how long it tends to last on skin
  sillage: 1 | 2 | 3 | 4 | 5;     // how far it carries
  intensity: Intensity;
  moods: MoodId[];
  sizes: Size[];
  story: string;
  glass: string;                  // what the bottle is made of and looks like
  swatch: string;                 // the colour of its chip
}

export const AREAS: Record<AreaId, { name: string; blurb: string }> = {
  her: { name: "For Her", blurb: "Soft, floral and bright." },
  him: { name: "For Him", blurb: "Woods, spice and fresh air." },
  unisex: { name: "Unisex", blurb: "For anyone: no rules." },
  exclusive: { name: "Exclusive", blurb: "Small runs and the collector's edition." },
  new: { name: "New Arrivals", blurb: "The latest on the shelf." },
};

export const FAMILIES: Family[] = [
  { id: "fresh", name: "Fresh", blurb: "Citrus, water and clean air. Bright, easy, made for daytime and warm weather.", typical: ["bergamot", "sea salt", "mint", "lavender"] },
  { id: "floral", name: "Floral", blurb: "Petals, from a single rose to a whole bouquet. Soft, romantic or radiant.", typical: ["rose", "jasmine", "peony", "lily of the valley"] },
  { id: "woody", name: "Woody", blurb: "Cedar, vetiver and smoke. Dry, deep and calm; good in the evening.", typical: ["cedar", "vetiver", "cypress", "pepper"] },
  { id: "amber", name: "Amber", blurb: "Resins, vanilla and warm spice. Rich and cosy; it hangs around.", typical: ["amber", "vanilla", "tonka", "saffron"] },
  { id: "green", name: "Green", blurb: "Leaves, herbs and moss. Crisp and natural, like cut stems.", typical: ["fig leaf", "basil", "galbanum", "moss"] },
];

const sizes = (p50: number, only100 = false): Size[] => (only100 ? [{ ml: 100, price: p50 }] : [
  { ml: 30, price: Math.round(p50 * 0.62) },
  { ml: 50, price: p50 },
  { ml: 100, price: Math.round(p50 * 1.62) },
]);

export const PRODUCTS: Product[] = [
  {
    key: "B01", id: "clear-hour", name: "Clear Hour", line: "A cold glass of morning light.", area: "unisex", family: "fresh", sub: "Citrus water",
    notes: { top: ["bergamot", "grapefruit zest", "sea salt"], heart: ["white tea", "water lily"], base: ["pale cedar", "clean musk"] },
    hours: [5, 7], sillage: 2, intensity: "light", moods: ["morning", "day"], sizes: sizes(118),
    story: "Built around a bright citrus top and a cool, watery heart. It is the one to wear when the day has not started yet.",
    glass: "A thick clear glass tablet with a smoked-glass cap and a brass band.", swatch: "#e9e3c2",
  },
  {
    key: "B02", id: "obsidian-gate", name: "Obsidian Gate", line: "Smoke, pepper and a closed door.", area: "him", family: "woody", sub: "Dark woods",
    notes: { top: ["black pepper", "cardamom"], heart: ["smoked cypress", "vetiver"], base: ["patchouli", "dark amber", "cedar"] },
    hours: [10, 12], sillage: 4, intensity: "rich", moods: ["evening", "occasion"], sizes: sizes(168),
    story: "Dry and dark, with pepper on top and a long smoky base. Made for evenings and for rooms that go quiet when you walk in.",
    glass: "Black lacquer with a matte cap, a gold collar and a single gold stripe.", swatch: "#1b1b20",
  },
  {
    key: "B03", id: "amber-ledger", name: "Amber Ledger", line: "Warm spice kept in an old bottle.", area: "unisex", family: "amber", sub: "Warm spice",
    notes: { top: ["cinnamon bark", "orange peel"], heart: ["labdanum", "tonka bean"], base: ["amber resin", "walnut wood", "vanilla"] },
    hours: [9, 11], sillage: 4, intensity: "rich", moods: ["evening", "day"], sizes: sizes(152),
    story: "A cosy, resinous scent: spice on top, a sweet amber heart and a woody base. It suits cold weather and long dinners.",
    glass: "Amber apothecary glass with a walnut cap, a brass ring and a paper label.", swatch: "#a1481c",
  },
  {
    key: "B04", id: "porcelain-veil", name: "Porcelain Veil", line: "Soft petals under a white cloth.", area: "her", family: "floral", sub: "Musky floral",
    notes: { top: ["pear", "pink pepper"], heart: ["peony", "jasmine petals", "orris"], base: ["white musk", "sandalwood"] },
    hours: [7, 8], sillage: 3, intensity: "medium", moods: ["day", "morning"], sizes: sizes(142),
    story: "A quiet floral: smooth, powdery and close to the skin. The musk keeps it soft for hours.",
    glass: "A white porcelain-glazed oval with a flush cap and a hairline of gold.", swatch: "#efeee8",
  },
  {
    key: "B05", id: "gilded-ribbon", name: "Gilded Ribbon", line: "Saffron, honey and a gold thread.", area: "unisex", family: "amber", sub: "Golden gourmand",
    notes: { top: ["mandarin", "saffron"], heart: ["honey", "ylang-ylang"], base: ["benzoin", "praline", "vanilla"] },
    hours: [9, 10], sillage: 4, intensity: "rich", moods: ["evening", "occasion"], sizes: sizes(176),
    story: "Sweet but not simple: saffron and honey over a smooth, nutty base. It glows rather than shouts.",
    glass: "A ribbed, brushed-gold column with a polished gold cap and a black ring.", swatch: "#d9b15c",
  },
  {
    key: "B06", id: "sunlit-facet", name: "Sunlit Facet", line: "Lemon light through cut crystal.", area: "her", family: "floral", sub: "Sparkling floral",
    notes: { top: ["lemon", "aldehydes"], heart: ["lily of the valley", "magnolia"], base: ["white woods", "cashmeran"] },
    hours: [7, 9], sillage: 3, intensity: "medium", moods: ["occasion", "day"], sizes: sizes(186),
    story: "A sparkling floral that opens like a window. Lemon and soft aldehydes on top, clean white flowers below.",
    glass: "An eight-sided twisted crystal bottle with a faceted gem for a cap.", swatch: "#bfe5ea",
  },
  {
    key: "B07", id: "cobalt-meridian", name: "Cobalt Meridian", line: "Sea air and lavender at noon.", area: "him", family: "fresh", sub: "Aromatic marine",
    notes: { top: ["lavender", "mint", "sea spray"], heart: ["geranium", "sage"], base: ["tonka bean", "oakmoss", "ambergris accord"] },
    hours: [8, 9], sillage: 3, intensity: "medium", moods: ["day", "morning"], sizes: sizes(134),
    story: "A classic fresh-aromatic shape, cleaned up: lavender and mint over a salty, mossy base.",
    glass: "Deep cobalt glass with a chrome cap and a silver label.", swatch: "#1b3a9a",
  },
  {
    key: "B08", id: "rose-orbit", name: "Rose Orbit", line: "A round rose with a fruity edge.", area: "her", family: "floral", sub: "Fruity rose",
    notes: { top: ["raspberry", "lychee"], heart: ["damask rose", "peony"], base: ["patchouli", "vanilla", "musk"] },
    hours: [8, 8], sillage: 3, intensity: "medium", moods: ["day", "occasion"], sizes: sizes(138),
    story: "Rose with a juicy edge, softened by vanilla and musk. Round, warm and easy to like.",
    glass: "A blush-pink glass bulb with a rose-gold dome cap.", swatch: "#e0708a",
  },
  {
    key: "B09", id: "emerald-reed", name: "Emerald Reed", line: "Cut stems and cold stone.", area: "new", family: "green", sub: "Herbal green",
    notes: { top: ["galbanum", "basil"], heart: ["fig leaf", "vetiver"], base: ["oakmoss", "cedarwood"] },
    hours: [7, 8], sillage: 3, intensity: "medium", moods: ["morning", "day"], sizes: sizes(126),
    story: "Crisp and green, like a handful of leaves crushed in your palm, with a dry woody finish.",
    glass: "Deep green glass with sixteen flutes, a brushed steel cap and a gold line.", swatch: "#12805a",
  },
  {
    key: "B10", id: "velour-crown", name: "Velour Crown", line: "The collector's edition.", area: "exclusive", family: "amber", sub: "Leather and incense",
    notes: { top: ["saffron", "bergamot"], heart: ["rose absolute", "leather accord", "incense"], base: ["aged oud accord", "ambergris", "amber"] },
    hours: [14, 18], sillage: 5, intensity: "rich", moods: ["occasion", "evening"], sizes: sizes(1450, true),
    story: "The house's showpiece: a slow, dark rose over leather and incense, finished with amber. Only sold in the 100 ml urn.",
    glass: "A burgundy glass urn on a champagne crystal base, closed by a gold crown stopper with ten spikes.", swatch: "#6a0f22",
  },
];

export const byKey = (k: string): Product | undefined => PRODUCTS.find((p) => p.key === k);
export const byId = (id: string): Product | undefined => PRODUCTS.find((p) => p.id === id);

export const money = (n: number) => "$" + n.toLocaleString("en-US");
export const hoursText = (h: [number, number]) => (h[0] === h[1] ? `about ${h[0]} hours` : `${h[0]} to ${h[1]} hours`);
export const SILLAGE_WORDS = ["", "stays close", "soft", "moderate", "strong", "fills a room"];
export const INTENSITY_WORDS: Record<Intensity, string> = { light: "Light", medium: "Medium", rich: "Rich" };
export const MOODS: { id: MoodId; name: string; blurb: string }[] = [
  { id: "morning", name: "Morning", blurb: "Clean, bright, quiet." },
  { id: "day", name: "Daytime", blurb: "Easy to wear all day." },
  { id: "evening", name: "Evening", blurb: "Warmer and deeper." },
  { id: "occasion", name: "A special night", blurb: "Something people notice." },
];

/* The discovery station: score every fragrance against what the visitor picked. A family match counts most, then mood, then strength. */
export interface Prefs { families: FamilyId[]; mood: MoodId | null; intensity: Intensity | null }
export interface Match { product: Product; score: number; why: string[] }

export function recommend(prefs: Prefs): Match[] {
  const out: Match[] = PRODUCTS.map((p) => {
    let score = 0;
    const why: string[] = [];
    if (prefs.families.includes(p.family)) { score += 5; why.push(`${FAMILIES.find((f) => f.id === p.family)!.name} family`); }
    if (prefs.mood && p.moods.includes(prefs.mood)) { score += p.moods[0] === prefs.mood ? 3 : 2; why.push(`good for ${MOODS.find((m) => m.id === prefs.mood)!.name.toLowerCase()}`); }
    if (prefs.intensity) {
      if (p.intensity === prefs.intensity) { score += 3; why.push(`${INTENSITY_WORDS[p.intensity].toLowerCase()} strength`); }
      else if ((prefs.intensity === "medium") || (p.intensity === "medium")) score += 1;
    }
    return { product: p, score, why };
  });
  return out.filter((m) => m.score > 0).sort((a, b) => b.score - a.score || a.product.sizes[0].price - b.product.sizes[0].price).slice(0, 3);
}

/* ---- the shopping bag (a demo: kept in this tab only, never sent anywhere) ---- */
export interface BagLine { key: BottleKey; ml: number; qty: number }
export const lineKey = (l: { key: string; ml: number }) => `${l.key}-${l.ml}`;
export const priceOf = (key: string, ml: number): number => byKey(key)?.sizes.find((s) => s.ml === ml)?.price ?? 0;
export const bagTotal = (lines: BagLine[]) => lines.reduce((t, l) => t + priceOf(l.key, l.ml) * l.qty, 0);
export const bagCount = (lines: BagLine[]) => lines.reduce((t, l) => t + l.qty, 0);
