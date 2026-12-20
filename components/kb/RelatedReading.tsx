import Link from "next/link";
import { getGuide } from "@/lib/kb/guides";
import { getTerm } from "@/lib/kb/glossary";
import { getServicePage } from "@/lib/kb/services";
import "./related.css";

/* A short block of plain links from a page that already gets visited (a case study, the certificates, the tools hub)
   to the explainer pages (guides, glossary, service details) that say more about the same thing.

   Why: Search Console (2026-12-14) listed 22 of these pages as "Discovered, currently not indexed": Google knows the
   address from the sitemap but has not visited it. A page with a link from a page that gets visited is found sooner and
   counts for more (docs/SEO-PAGES.md, "The link ladder"). Titles are read from the pages' own data, so a link text
   cannot drift from the page it opens. A slug that does not exist is skipped at build time by the check script, not
   here. Server component, no script, links are not prefetched. */

export type Related =
  | { kind: "guide"; slug: string }
  | { kind: "term"; slug: string }
  | { kind: "service"; slug: string };

function resolve(r: Related): { href: string; label: string; kindLabel: string } | null {
  if (r.kind === "guide") {
    const g = getGuide(r.slug);
    return g ? { href: `/guides/${g.slug}`, label: g.h1, kindLabel: "GUIDE" } : null;
  }
  if (r.kind === "term") {
    const t = getTerm(r.slug);
    return t ? { href: `/glossary/${t.slug}`, label: t.h1, kindLabel: "GLOSSARY" } : null;
  }
  const s = getServicePage(r.slug);
  return s ? { href: `/services/${s.slug}`, label: s.h1, kindLabel: "SERVICE" } : null;
}

export default function RelatedReading({ title = "Read more about this", lead, items }: { title?: string; lead?: string; items: Related[] }) {
  const rows = items.map(resolve).filter((x): x is NonNullable<ReturnType<typeof resolve>> => x !== null);
  if (rows.length === 0) return null;
  return (
    <section className="rr" aria-labelledby="rr-t">
      <h2 id="rr-t" className="rr-h">{title}</h2>
      {lead ? <p className="rr-lead">{lead}</p> : null}
      <ul className="rr-list">
        {rows.map((r) => (
          <li key={r.href}>
            <Link href={r.href} prefetch={false}>
              <span className="rr-kind">{r.kindLabel}</span>
              <span className="rr-label">{r.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
