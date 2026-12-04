import type { ReactNode } from "react";
import type { Block } from "@/lib/kb/types";
import Inline from "./Inline";

/* Draws the content blocks of an explainer page (lib/kb/types.ts). Server-only. */

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** The h2 headings with a unique id each, for the "on this page" list and the anchors */
export function headings(blocks: Block[]): { id: string; text: string }[] {
  const seen = new Set<string>();
  const out: { id: string; text: string }[] = [];
  for (const b of blocks) {
    if (b.t !== "h2") continue;
    let id = b.id ?? slug(b.x);
    while (seen.has(id)) id += "-2";
    seen.add(id);
    out.push({ id, text: b.x });
  }
  return out;
}

export default function Blocks({ blocks }: { blocks: Block[] }): ReactNode {
  const ids = headings(blocks);
  let h = 0;
  return blocks.map((b, i) => {
    switch (b.t) {
      case "p":
        return <p key={i}><Inline text={b.x} /></p>;
      case "h2":
        return <h2 key={i} id={ids[h++].id}>{b.x}</h2>;
      case "h3":
        return <h3 key={i}>{b.x}</h3>;
      case "ul":
        return <ul key={i}>{b.x.map((li) => <li key={li}><Inline text={li} /></li>)}</ul>;
      case "ol":
        return <ol key={i}>{b.x.map((li) => <li key={li}><Inline text={li} /></li>)}</ol>;
      case "code":
        return (
          <figure key={i} className="kb-code">
            {b.cap ? <figcaption>{b.cap}</figcaption> : null}
            <pre tabIndex={0}><code>{b.x}</code></pre>
          </figure>
        );
      case "table":
        return (
          <div key={i} className="kb-tablewrap" role="region" aria-label={b.cap} tabIndex={0}>
            <table>
              <caption>{b.cap}</caption>
              <thead><tr>{b.head.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>
                {b.rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((c, ci) => (ci === 0 ? <th key={ci} scope="row"><Inline text={c} /></th> : <td key={ci}><Inline text={c} /></td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "note":
        return (
          <div key={i} className="kb-note" role="note">
            {b.title ? <p className="kb-note-t">{b.title}</p> : null}
            <p><Inline text={b.x} /></p>
          </div>
        );
    }
  });
}
