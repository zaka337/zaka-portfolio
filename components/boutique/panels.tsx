"use client";

import { useState, type ReactNode } from "react";
import {
  AREAS, BRAND, DEMO_LINE, FAMILIES, INTENSITY_WORDS, MOODS, PRODUCTS, SILLAGE_WORDS, SMELL_LINE,
  bagCount, bagTotal, byKey, hoursText, money, priceOf, recommend,
  type BottleKey, type FamilyId, type Intensity, type MoodId, type Product,
} from "@/lib/boutique-data";
import type { Bag } from "./useBag";
import type { PlaceId } from "./engine/engine";

/* The boutique's panels. They are used twice: over the 3D shop (as cards at the side, or sheets on a phone) and in the plain version of the page.
   Nothing here talks to the 3D engine: what a button does is passed in. */

export const defaultMl = (p: Product) => (p.sizes.length > 1 ? p.sizes[1].ml : p.sizes[0].ml);

/* ---- small pieces ---- */
const I = (d: string) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
export const Icon = {
  close: I("M6 6l12 12M18 6L6 18"),
  bag: I("M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2"),
  sound: I("M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"),
  mute: I("M4 9v6h4l5 4V5L8 9H4zM17 9l5 6M22 9l-5 6"),
  go: I("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5 5-2z"),
  help: I("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"),
  exit: I("M10 5H5v14h5M14 8l4 4-4 4M18 12H9"),
};

export function Swatch({ p, size }: { p: Product; size?: number }) {
  return <span className="bq-sw" aria-hidden="true" style={{ background: `radial-gradient(circle at 34% 28%, rgba(255,255,255,0.55) 0, rgba(255,255,255,0) 38%), ${p.swatch}`, ...(size ? { width: size, height: size } : null) }} />;
}

function Meter({ n, of = 5 }: { n: number; of?: number }) {
  return <span className="bq-meter" aria-hidden="true">{Array.from({ length: of }, (_, i) => <i key={i} data-on={i < n ? "" : undefined} />)}</span>;
}

function Head({ small, onClose, closeLabel }: { small: string; onClose: () => void; closeLabel: string }) {
  return (
    <div className="bq-ph">
      <small>{small}</small>
      <div className="bq-ph-btns">
        <button type="button" className="bq-x" onClick={onClose} aria-label={closeLabel}>{Icon.close}</button>
      </div>
    </div>
  );
}

const familyName = (id: FamilyId) => FAMILIES.find((f) => f.id === id)?.name ?? id;

/* ---- one fragrance: name, notes, numbers, sizes, add to bag ---- */
export function ProductDetail({ p, bag, say, footer }: { p: Product; bag: Bag; say: (t: string) => void; footer?: ReactNode }) {
  const [ml, setMl] = useState(defaultMl(p));
  const price = priceOf(p.key, ml);
  const longevity = Math.max(1, Math.min(5, Math.round((p.hours[0] + p.hours[1]) / 2 / 3.6)));
  return (
    <>
      <div className="bq-pb">
        <h2 className="bq-title">{p.name}</h2>
        <p className="bq-tagline">{p.line}</p>
        <div className="bq-tags">
          <span className="bq-tag">{familyName(p.family)}</span>
          <span className="bq-tag">{p.sub}</span>
          <span className="bq-tag">{AREAS[p.area].name}</span>
        </div>
        <h3 className="bq-h">Notes</h3>
        <div className="bq-notes">
          <div className="bq-note"><span>Top</span><b>{p.notes.top.join(", ")}</b></div>
          <div className="bq-note"><span>Heart</span><b>{p.notes.heart.join(", ")}</b></div>
          <div className="bq-note"><span>Base</span><b>{p.notes.base.join(", ")}</b></div>
        </div>
        <h3 className="bq-h">How it wears</h3>
        <div className="bq-facts">
          <div className="bq-fact"><span>Longevity</span><Meter n={longevity} /><b>{hoursText(p.hours)}</b></div>
          <div className="bq-fact"><span>Sillage</span><Meter n={p.sillage} /><b>{SILLAGE_WORDS[p.sillage]}</b></div>
          <div className="bq-fact"><span>Strength</span><b>{INTENSITY_WORDS[p.intensity]}</b></div>
          <div className="bq-fact"><span>Best for</span><b>{p.moods.map((m) => MOODS.find((x) => x.id === m)?.name ?? m).join(", ")}</b></div>
        </div>
        <h3 className="bq-h">The story</h3>
        <p className="bq-story">{p.story}</p>
        <h3 className="bq-h">The bottle</h3>
        <p className="bq-story">{p.glass}</p>
        <p className="bq-fine">{SMELL_LINE} Longevity and sillage are typical figures and vary with skin and weather. The prices and sizes are made up for this demo.</p>
      </div>
      <div className="bq-pf">
        <div className="bq-sizes" role="radiogroup" aria-label={`Size of ${p.name}`}>
          {p.sizes.map((s) => (
            <button key={s.ml} type="button" role="radio" aria-checked={s.ml === ml} className="bq-size" onClick={() => setMl(s.ml)}>
              <b>{s.ml} ml</b><span>{money(s.price)}</span>
            </button>
          ))}
        </div>
        <div className="bq-row">
          <button type="button" className="bq-btn is-primary" onClick={() => { bag.add(p.key, ml); say(`${p.name}, ${ml} ml, is in your bag`); }}>Add to bag - {money(price)}</button>
        </div>
        {footer}
      </div>
    </>
  );
}

/* ---- the bag, the demo checkout, and the confirmation ---- */
export function BagPanel({ bag, onClose, onGoShop, wide = true }: { bag: Bag; onClose: () => void; onGoShop?: () => void; wide?: boolean }) {
  const [view, setView] = useState<"bag" | "checkout" | "done">("bag");
  const [order, setOrder] = useState("");
  const total = bagTotal(bag.lines);
  const count = bagCount(bag.lines);

  const place = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    setOrder(`DEMO-${code}`);
    bag.clear();
    setView("done");
  };

  return (
    <aside className={`bq-panel${wide ? " is-wide" : ""}`} role="dialog" aria-label="Your bag">
      <Head small={view === "bag" ? "Your bag" : view === "checkout" ? "Demo checkout" : "Demo order"} onClose={onClose} closeLabel="Close the bag" />
      {view === "done" ? (
        <div className="bq-pb">
          <div className="bq-done">
            <h2 className="bq-title">Thank you</h2>
            <p className="bq-tagline">This was a demo order.</p>
            <div className="bq-order">{order}</div>
            <p className="bq-story">Nothing was ordered. No payment was taken, nothing was sent anywhere, and no details were asked for. {BRAND} is a fictional shop made for this portfolio.</p>
          </div>
          <div className="bq-row" style={{ marginTop: 18 }}>
            <button type="button" className="bq-btn is-primary" onClick={onGoShop ?? onClose}>Back to the shop</button>
          </div>
        </div>
      ) : (
        <>
          <div className="bq-pb">
            <div className="bq-banner"><b>DEMO.</b> {view === "checkout" ? "This checkout asks for no card, no name and no address, because nothing here is sold. Press the button to see how an order would end." : "A fictional shop: nothing is for sale and no payment is taken."}</div>
            {bag.lines.length === 0 ? (
              <p className="bq-empty">Your bag is empty. Walk up to a bottle, press E (or tap it) to pick it up, and choose Add to bag.</p>
            ) : bag.lines.map((l) => {
              const p = byKey(l.key)!;
              return (
                <div className="bq-line" key={`${l.key}-${l.ml}`}>
                  <Swatch p={p} />
                  <div>
                    <b>{p.name}</b>
                    <small>{l.ml} ml - {money(priceOf(l.key, l.ml))} each</small>
                    {view === "bag" && (
                      <div className="bq-qty" role="group" aria-label={`Quantity of ${p.name}`}>
                        <button type="button" aria-label={`One fewer ${p.name}`} onClick={() => bag.setQty(l.key, l.ml, l.qty - 1)}>-</button>
                        <span aria-live="polite">{l.qty}</span>
                        <button type="button" aria-label={`One more ${p.name}`} onClick={() => bag.setQty(l.key, l.ml, l.qty + 1)}>+</button>
                      </div>
                    )}
                    {view === "checkout" && <small>Quantity {l.qty}</small>}
                  </div>
                  <div className="bq-price">
                    {money(priceOf(l.key, l.ml) * l.qty)}
                    {view === "bag" && <button type="button" onClick={() => bag.setQty(l.key, l.ml, 0)}>Remove</button>}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="bq-pf">
            <div className="bq-total"><span>{count} {count === 1 ? "item" : "items"}</span><b>{money(total)}</b></div>
            {view === "bag" ? (
              <div className="bq-row">
                <button type="button" className="bq-btn is-primary" disabled={count === 0} onClick={() => setView("checkout")}>Checkout (demo)</button>
              </div>
            ) : (
              <div className="bq-row">
                <button type="button" className="bq-btn is-quiet" onClick={() => setView("bag")}>Back to bag</button>
                <button type="button" className="bq-btn is-primary" disabled={count === 0} onClick={place}>Place demo order</button>
              </div>
            )}
            <p className="bq-fine">{DEMO_LINE}</p>
          </div>
        </>
      )}
    </aside>
  );
}

/* ---- the discovery station: tell it what you like, it picks up to three; and a short guide to the families ---- */
export function StationPanel({ bag, say, onClose, onLook, inline = false }: { bag: Bag; say: (t: string) => void; onClose?: () => void; onLook?: (k: BottleKey) => void; inline?: boolean }) {
  const [tab, setTab] = useState<"find" | "families">("find");
  const [fams, setFams] = useState<FamilyId[]>([]);
  const [mood, setMood] = useState<MoodId | null>(null);
  const [inten, setInten] = useState<Intensity | null>(null);
  const matches = recommend({ families: fams, mood, intensity: inten });
  const asked = fams.length > 0 || mood !== null || inten !== null;
  const toggle = (id: FamilyId) => setFams((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const body = (
    <>
      <div className="bq-tabs" role="tablist" aria-label="Fragrance discovery">
        <button type="button" role="tab" aria-selected={tab === "find"} onClick={() => setTab("find")}>Find your scent</button>
        <button type="button" role="tab" aria-selected={tab === "families"} onClick={() => setTab("families")}>The families</button>
      </div>
      {tab === "find" ? (
        <>
          <h3 className="bq-h">What do you like the smell of?</h3>
          <div className="bq-chips">
            {FAMILIES.map((f) => (
              <button key={f.id} type="button" className="bq-opt" aria-pressed={fams.includes(f.id)} onClick={() => toggle(f.id)}>{f.name}<small>{f.typical.slice(0, 2).join(", ")}</small></button>
            ))}
          </div>
          <h3 className="bq-h">When will you wear it?</h3>
          <div className="bq-chips" role="radiogroup" aria-label="When you will wear it">
            {MOODS.map((m) => (
              <button key={m.id} type="button" role="radio" aria-checked={mood === m.id} className="bq-opt" onClick={() => setMood(mood === m.id ? null : m.id)}>{m.name}<small>{m.blurb}</small></button>
            ))}
          </div>
          <h3 className="bq-h">How strong?</h3>
          <div className="bq-chips" role="radiogroup" aria-label="How strong">
            {(["light", "medium", "rich"] as Intensity[]).map((s) => (
              <button key={s} type="button" role="radio" aria-checked={inten === s} className="bq-opt" onClick={() => setInten(inten === s ? null : s)}>{INTENSITY_WORDS[s]}</button>
            ))}
          </div>
          <h3 className="bq-h">{asked ? (matches.length ? "Try these" : "Nothing matches that") : "Your matches"}</h3>
          {!asked && <p className="bq-story">Choose one or more of the above and the best matches appear here.</p>}
          {asked && !matches.length && <p className="bq-story">None of the ten fits all of that. Take one of the choices off.</p>}
          {matches.map((m) => (
            <div className="bq-match" key={m.product.key}>
              <Swatch p={m.product} />
              <div>
                <b>{m.product.name}</b>
                <p>{m.product.line} {m.why.length ? `(${m.why.join(", ")})` : ""}</p>
                <div className="bq-row">
                  {onLook && <button type="button" className="bq-btn is-small" onClick={() => onLook(m.product.key)}>Look closer</button>}
                  <button type="button" className="bq-btn is-small" onClick={() => { const ml = defaultMl(m.product); bag.add(m.product.key, ml); say(`${m.product.name}, ${ml} ml, is in your bag`); }}>Add to bag</button>
                </div>
              </div>
            </div>
          ))}
        </>
      ) : (
        <>
          {FAMILIES.map((f) => (
            <div className="bq-fam" key={f.id}>
              <b>{f.name}</b>
              <p>{f.blurb}</p>
              <p style={{ marginTop: 6 }}>Here: {PRODUCTS.filter((p) => p.family === f.id).map((p) => p.name).join(", ")}.</p>
            </div>
          ))}
        </>
      )}
      <p className="bq-fine">{SMELL_LINE}</p>
    </>
  );

  if (inline) return <div className="bq-inline">{body}</div>;
  return (
    <aside className="bq-panel is-wide" role="dialog" aria-label="Fragrance discovery">
      <Head small="Fragrance discovery" onClose={onClose ?? (() => undefined)} closeLabel="Close the discovery station" />
      <div className="bq-pb">{body}</div>
    </aside>
  );
}

/* ---- "Go to": jump to a part of the shop ---- */
export const PLACE_LIST: Array<{ id: PlaceId; name: string; what: string }> = [
  { id: "entrance", name: "Entrance", what: "Just inside the glass doors" },
  { id: "table", name: "The Collector's Table", what: "The centre of the shop" },
  { id: "her", name: "For Her", what: "Soft, floral and bright" },
  { id: "him", name: "For Him", what: "Woods, spice and fresh air" },
  { id: "unisex", name: "Unisex", what: "For anyone" },
  { id: "new", name: "New Arrivals", what: "The latest on the shelf" },
  { id: "exclusive", name: "Exclusive", what: "The collector's edition" },
  { id: "station", name: "Fragrance Discovery", what: "Find a scent that suits you" },
  { id: "lounge", name: "Lounge", what: "Armchairs and a lamp" },
  { id: "checkout", name: "Checkout", what: "The demo till" },
  { id: "plaza", name: "Outside", what: "Back on the plaza" },
];

export function GoPanel({ onGo, onClose }: { onGo: (id: PlaceId) => void; onClose: () => void }) {
  return (
    <aside className="bq-panel" role="dialog" aria-label="Go to">
      <Head small="Go to" onClose={onClose} closeLabel="Close this list" />
      <div className="bq-pb">
        <div className="bq-go">
          {PLACE_LIST.map((p) => (
            <button key={p.id} type="button" className="bq-btn" onClick={() => onGo(p.id)}>
              {p.name}
              <small style={{ display: "block", marginTop: 3, letterSpacing: "0.04em", textTransform: "none", color: "var(--bq-faint)" }}>{p.what}</small>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ---- help: the controls, what this is, and the picture quality switch ---- */
export function HelpPanel({ touch, quality, tier, onQuality, onPlain, onClose }: {
  touch: boolean; quality: string; tier: number; onQuality: (t: "auto" | 0 | 1 | 2 | 3) => void; onPlain: () => void; onClose: () => void;
}) {
  const names = ["High", "Medium", "Low", "Lowest"];
  return (
    <aside className="bq-panel" role="dialog" aria-label="Help">
      <Head small="Help" onClose={onClose} closeLabel="Close help" />
      <div className="bq-pb">
        <h3 className="bq-h">How to move</h3>
        {touch ? (
          <dl className="bq-keylist">
            <dt><span className="bq-kbd">Left thumb</span></dt><dd>Drag to walk</dd>
            <dt><span className="bq-kbd">Right thumb</span></dt><dd>Drag to look around</dd>
            <dt><span className="bq-kbd">Tap</span></dt><dd>Pick up the bottle in the middle of the screen</dd>
          </dl>
        ) : (
          <dl className="bq-keylist">
            <dt><span className="bq-kbd">W</span> <span className="bq-kbd">A</span> <span className="bq-kbd">S</span> <span className="bq-kbd">D</span></dt><dd>Walk (the arrow keys work too)</dd>
            <dt><span className="bq-kbd">Mouse</span></dt><dd>Look around</dd>
            <dt><span className="bq-kbd">Shift</span></dt><dd>Hurry</dd>
            <dt><span className="bq-kbd">E</span></dt><dd>Pick up the bottle you are looking at, or use the station and the till</dd>
            <dt><span className="bq-kbd">Esc</span></dt><dd>Free the mouse, or close a panel</dd>
            <dt><span className="bq-kbd">B</span> <span className="bq-kbd">G</span> <span className="bq-kbd">M</span></dt><dd>Bag, Go to, Mute</dd>
          </dl>
        )}
        <h3 className="bq-h">Picture quality</h3>
        <div className="bq-chips" role="radiogroup" aria-label="Picture quality">
          <button type="button" role="radio" aria-checked={quality === "auto"} className="bq-opt" onClick={() => onQuality("auto")}>Automatic<small>{quality === "auto" ? `now ${names[tier]}` : "adjusts to your device"}</small></button>
          {names.map((n, i) => (
            <button key={n} type="button" role="radio" aria-checked={quality === String(i)} className="bq-opt" onClick={() => onQuality(i as 0 | 1 | 2 | 3)}>{n}</button>
          ))}
        </div>
        <h3 className="bq-h">About this</h3>
        <p className="bq-story">{DEMO_LINE} The shop was modelled and lit in Blender, then drawn here in your browser, live. {BRAND} is an invented house and the ten fragrances, their notes and their prices are made up.</p>
        <p className="bq-fine">{SMELL_LINE}</p>
        <div className="bq-row" style={{ marginTop: 16 }}>
          <button type="button" className="bq-btn is-small" onClick={onPlain}>Switch to the plain version</button>
        </div>
      </div>
    </aside>
  );
}
