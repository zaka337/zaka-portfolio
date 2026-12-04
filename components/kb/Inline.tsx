import Link from "next/link";
import type { ReactNode } from "react";

/* The tiny inline markup of the explainer pages (lib/kb/types.ts): **bold**, `code` and [label](address).
   A server component: no script reaches the browser for any of it. Links to pages of this site do not prefetch (a
   reading page links to many routes; fetching them all on load would cost the visitor data for nothing). Links to other
   sites open in a new tab and say so for screen readers. */

const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

export default function Inline({ text }: { text: string }): ReactNode {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    const m = part.startsWith("[") ? LINK.exec(part) : null;
    if (!m) return part;
    const [, label, href] = m;
    if (href.startsWith("/")) return <Link key={i} href={href} prefetch={false}>{label}</Link>;
    return (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer">
        {label}
        <span className="kb-ext" aria-hidden="true">{'↗'}</span>
        <span className="kb-sr"> (opens in a new tab)</span>
      </a>
    );
  });
}
