import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Blocks, { headings } from "@/components/kb/Blocks";
import Inline from "@/components/kb/Inline";
import { Crumbs, Faq, KbFoot, KbShell, Ladder, RefList } from "@/components/kb/Parts";
import { TERMS, getTerm, termNeighbours } from "@/lib/kb/glossary";
import { dateOf } from "@/lib/pageDates";
import { PERSON_ID, WEBSITE_ID, breadcrumbNode, isoDateTime } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/* One page per glossary term (lib/kb/glossary). Static, no script of its own. */

export const dynamicParams = false;

export function generateStaticParams() {
  return TERMS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTerm(slug);
  if (!t) return {};
  const url = `${SITE_URL}/glossary/${t.slug}`;
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: t.title,
      description: t.description,
      url,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${t.term}, explained by ${SITE_NAME}` }],
    },
  };
}

const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function TermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTerm(slug);
  if (!t) notFound();

  const { prev, next, n } = termNeighbours(slug);
  const url = `${SITE_URL}/glossary/${t.slug}`;
  const modified = dateOf(`/glossary/${t.slug}`);
  const toc = headings(t.blocks);

  return (
    <KbShell back={{ label: "QA GLOSSARY", href: "/glossary" }} label={`TERM ${n} OF ${TERMS.length}`} side={{ label: "QA CHALLENGE", href: "/qa-challenge" }}>
      <JsonLd
        data={[
          breadcrumbNode([["QA glossary", "/glossary"], [t.term, `/glossary/${t.slug}`]]),
          {
            "@type": "DefinedTerm",
            "@id": `${url}#term`,
            name: t.term,
            description: t.lead.replace(/\*\*|`/g, ""),
            url,
            inDefinedTermSet: `${SITE_URL}/glossary`,
          },
          {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: t.h1,
            description: t.description,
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
        <Crumbs trail={[{ label: "Home", href: "/" }, { label: "QA glossary", href: "/glossary" }, { label: t.term, href: `/glossary/${t.slug}` }]} />
        <p className="kb-micro" style={{ marginTop: 22 }}>QA GLOSSARY {'·'} TERM {n} OF {TERMS.length}</p>
        <h1 className="kb-h1">{t.h1}</h1>
        <p className="kb-lead"><Inline text={t.lead} /></p>
        <p className="kb-meta"><span>Updated {longDate(modified)}</span></p>

        <nav className="kb-toc" aria-label="On this page">
          <p className="kb-micro">ON THIS PAGE</p>
          <ol>
            {toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
            {t.faq.length ? <li><a href="#faq-t">Questions people ask</a></li> : null}
          </ol>
        </nav>

        <div className="kb-body">
          <Blocks blocks={t.blocks} />
        </div>

        <Faq items={t.faq} />
        <RefList title="Where the facts come from" items={t.sources} />
        <RefList title="See also on this site" items={[...t.see, { label: "The QA glossary", href: "/glossary" }, { label: "Guides to the website health check", href: "/guides" }]} />
        <Ladder
          noun="terms"
          labels={["Simpler idea, before this one", "A little harder, next"]}
          prev={prev ? { label: prev.term, href: `/glossary/${prev.slug}` } : undefined}
          next={next ? { label: next.term, href: `/glossary/${next.slug}` } : undefined}
          hub={{ label: "Back to the QA glossary", href: "/glossary" }}
        />
        <KbFoot />
      </div>
    </KbShell>
  );
}
