"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AREAS, BRAND_CAPS, DEMO_LINE, FAMILIES, INTENSITY_WORDS, PRODUCTS, SILLAGE_WORDS, SMELL_LINE, TAGLINE,
  bagCount, hoursText, money, type AreaId, type Product,
} from "@/lib/boutique-data";
import type { Bag } from "./useBag";
import { BagPanel, Icon, StationPanel, Swatch, defaultMl } from "./panels";

/* The plain version: the same ten fragrances, the same bag and the same demo checkout as a normal page, with no 3D and no sound.
   It is what a browser without WebGL gets, what the visitor can choose, and a page a screen reader can read from top to bottom. */

const ORDER: AreaId[] = ["her", "him", "unisex", "new", "exclusive"];

function Card({ p, bag, say }: { p: Product; bag: Bag; say: (t: string) => void }) {
  const [ml, setMl] = useState(defaultMl(p));
  const price = p.sizes.find((s) => s.ml === ml)?.price ?? p.sizes[0].price;
  const fam = FAMILIES.find((f) => f.id === p.family)?.name ?? "";
  return (
    <article className="bq-card" aria-labelledby={`bq-card-${p.key}`}>
      <div className="bq-card-top">
        <Swatch p={p} />
        <div>
          <h3 id={`bq-card-${p.key}`}>{p.name}</h3>
          <p>{p.line}</p>
        </div>
      </div>
      <div className="bq-tags">
        <span className="bq-tag">{fam}</span>
        <span className="bq-tag">{p.sub}</span>
        <span className="bq-tag">{INTENSITY_WORDS[p.intensity]}</span>
      </div>
      <div className="bq-notes">
        <div className="bq-note"><span>Top</span><b>{p.notes.top.join(", ")}</b></div>
        <div className="bq-note"><span>Heart</span><b>{p.notes.heart.join(", ")}</b></div>
        <div className="bq-note"><span>Base</span><b>{p.notes.base.join(", ")}</b></div>
      </div>
      <p className="bq-story">{p.story}</p>
      <p className="bq-fine" style={{ margin: "0 0 12px" }}>Lasts {hoursText(p.hours)}. Sillage: {SILLAGE_WORDS[p.sillage]}. {p.glass}</p>
      <div className="bq-sp" />
      <div className="bq-sizes" role="radiogroup" aria-label={`Size of ${p.name}`}>
        {p.sizes.map((s) => (
          <button key={s.ml} type="button" role="radio" aria-checked={s.ml === ml} className="bq-size" onClick={() => setMl(s.ml)}><b>{s.ml} ml</b><span>{money(s.price)}</span></button>
        ))}
      </div>
      <button type="button" className="bq-btn is-primary" onClick={() => { bag.add(p.key, ml); say(`${p.name}, ${ml} ml, is in your bag`); }}>Add to bag - {money(price)}</button>
    </article>
  );
}

export default function Plain({ bag, say, note, canEnter, onEnter }: { bag: Bag; say: (t: string) => void; note?: string | null; canEnter: boolean; onEnter: () => void }) {
  const [bagOpen, setBagOpen] = useState(false);
  const n = bagCount(bag.lines);
  return (
    <div className="bq-plain">
      <div className="bq-plain-bar">
        <Link href="/tools" prefetch={false} className="bq-btn is-small is-quiet">Back to the site</Link>
        <div className="bq-tools">
          {canEnter && <button type="button" className="bq-btn is-small" onClick={onEnter}>Walk in (3D)</button>}
          <button type="button" className="bq-chip" onClick={() => setBagOpen(true)} aria-label={`Open your bag, ${n} ${n === 1 ? "item" : "items"}`}>
            {Icon.bag}<span>Bag</span>{n > 0 && <span className="bq-count">{n}</span>}
          </button>
        </div>
      </div>
      <div className="bq-plain-in">
        <header>
          <h1 className="bq-mark">{BRAND_CAPS}</h1>
          <p className="bq-sub">{TAGLINE}</p>
          <p className="bq-demo" style={{ margin: "0 auto" }}><b>Demo.</b> {DEMO_LINE} {SMELL_LINE}</p>
          {note && <p className="bq-demo" style={{ margin: "12px auto 0" }}>{note}</p>}
        </header>

        <h2>Find your scent</h2>
        <p>Choose what you like and the best matches appear.</p>
        <StationPanel bag={bag} say={say} inline />

        {ORDER.map((a) => {
          const list = PRODUCTS.filter((p) => p.area === a);
          if (!list.length) return null;
          return (
            <section key={a} aria-labelledby={`bq-sec-${a}`}>
              <h2 id={`bq-sec-${a}`}>{AREAS[a].name}</h2>
              <p>{AREAS[a].blurb}</p>
              <div className="bq-cards">{list.map((p) => <Card key={p.key} p={p} bag={bag} say={say} />)}</div>
            </section>
          );
        })}
      </div>
      {bagOpen && <BagPanel bag={bag} onClose={() => setBagOpen(false)} />}
    </div>
  );
}
