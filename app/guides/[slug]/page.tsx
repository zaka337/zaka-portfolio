import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Blocks, { headings } from "@/components/kb/Blocks";
import Inline from "@/components/kb/Inline";
import { CheckCta, Crumbs, Faq, KbShell, Ladder, RefList } from "@/components/kb/Parts";
import { CATEGORY_NAME, GUIDES, checksOf, getGuide, neighbours } from "@/lib/kb/guides";
import { dateOf } from "@/lib/pageDates";
import { PERSON_ID, WEBSITE_ID, breadcrumbNode, isoDateTime } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/* One page per group of checks of the free website health check (lib/kb/guides). Static, no script of its own. */

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  const url = `${SITE_URL}/guides/${g.slug}`;
  return {
    // absolute: topic pages carry no brand name in the title (the root layout would add one)
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: g.title,
      description: g.description,
      url,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${g.h1}, a guide by ${SITE_NAME}` }],
    },
  };
}

const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const { prev, next, n } = neighbours(slug);
  const url = `${SITE_URL}/guides/${g.slug}`;
  const modified = dateOf(`/guides/${g.slug}`);
  const covered = checksOf(g);
  const toc = headings(g.blocks);

  return (
    <KbShell back={{ label: "ALL GUIDES", href: "/guides" }} label={`GUIDE ${n} OF ${GUIDES.length}`} side={{ label: "FREE CHECK", href: "/tools/site-check" }}>
      <JsonLd
        data={[
          breadcrumbNode([["Guides", "/guides"], [g.h1, `/guides/${g.slug}`]]),
          {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: g.h1,
            description: g.description,
            url,
            mainEntityOfPage: url,
            inLanguage: "en",
            dateModified: isoDateTime(modified),
            author: { "@id": PERSON_ID },
            isPartOf: { "@id": WEBSITE_ID },
          },
        ]}
      />
      <div className="kb-col">
        <Crumbs trail={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: g.h1, href: `/guides/${g.slug}` }]} />
        <p className="kb-micro" style={{ marginTop: 22 }}>GUIDE {n} OF {GUIDES.length} {'·'} WEBSITE HEALTH CHECK</p>
        <h1 className="kb-h1">{g.h1}</h1>
        <p className="kb-lead"><Inline text={g.lead} /></p>
        <p className="kb-meta">
          <span>Updated {longDate(modified)}</span>
          <span>Explains {covered.length} {covered.length === 1 ? "check" : "checks"} of the scanner behind the free tool</span>
        </p>

        <section className="kb-glance" aria-label="At a glance">
          <p className="kb-micro">AT A GLANCE</p>
          <ul>{g.glance.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>
        </section>

        <div className="kb-tablewrap" role="region" aria-label="The checks this guide explains" tabIndex={0}>
          <table>
            <caption>The checks this guide explains, and the points each one carries</caption>
            <thead><tr><th scope="col">Check</th><th scope="col">Group</th><th scope="col">Points</th></tr></thead>
            <tbody>
              {covered.map((c) => (
                <tr key={c.id}>
                  <th scope="row">{c.title} <code>{c.id}</code></th>
                  <td>{CATEGORY_NAME[c.category] ?? c.category}</td>
                  <td>{c.weight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <nav className="kb-toc" aria-label="On this page">
          <p className="kb-micro">ON THIS PAGE</p>
          <ol>
            {toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
            {g.faq.length ? <li><a href="#faq-t">Questions people ask</a></li> : null}
          </ol>
        </nav>

        <div className="kb-body">
          <Blocks blocks={g.blocks} />
        </div>

        <Faq items={g.faq} />
        <RefList title="Where the facts come from" items={g.sources} />
        <RefList title="See also on this site" items={[...g.see, { label: "All the guides", href: "/guides" }]} />
        <Ladder
          noun="guides"
          prev={prev ? { label: prev.h1, href: `/guides/${prev.slug}` } : undefined}
          next={next ? { label: next.h1, href: `/guides/${next.slug}` } : undefined}
          hub={{ label: "Back to all the website health check guides", href: "/guides" }}
        />
        <CheckCta />
      </div>
    </KbShell>
  );
}
