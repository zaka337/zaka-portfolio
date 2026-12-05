import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Blocks, { headings } from "@/components/kb/Blocks";
import Inline from "@/components/kb/Inline";
import { Crumbs, Faq, KbFoot, KbShell, Ladder, RefList } from "@/components/kb/Parts";
import ServiceAsk from "@/components/services/ServiceAsk";
import { AVAIL } from "@/lib/availability";
import { SERVICE_PAGES, getServicePage } from "@/lib/kb/services";
import type { Block } from "@/lib/kb/types";
import { dateOf } from "@/lib/pageDates";
import { WEBSITE_ID, breadcrumbNode, isoDateTime, personRef } from "@/lib/seo";
import { SERVICES, askMessage, timelineOf } from "@/lib/services";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/* One page per offer on /services. The facts (what you get, what is needed, what is not included, the timeline) are
   read from lib/services.ts, the same data the /services page uses, so the two can never disagree. The content file in
   lib/kb/services only adds what a longer page can say. No prices anywhere: each piece is priced in writing first. */

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (!p) return {};
  const url = `${SITE_URL}/services/${p.slug}`;
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: p.title,
      description: p.description,
      url,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${p.h1} by ${SITE_NAME}` }],
    },
  };
}

const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function ServicePageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getServicePage(slug);
  const s = p ? SERVICES.find((x) => x.id === p.id) : undefined;
  if (!p || !s) notFound();

  const i = SERVICE_PAGES.findIndex((x) => x.slug === slug);
  const prev = SERVICE_PAGES[i - 1];
  const next = SERVICE_PAGES[i + 1];
  const others = SERVICE_PAGES.filter((x) => x.slug !== slug);

  const url = `${SITE_URL}/services/${p.slug}`;
  const serviceId = `${SITE_URL}/services#${s.id}`;
  const modified = dateOf(`/services/${p.slug}`);
  const time = timelineOf(s.pick);
  const fill = (text: string) => text.split("{time}").join(time);

  /* the offer itself, from lib/services.ts, ahead of what this page adds */
  const offer: Block[] = [
    { t: "h2", x: "What is in this piece of work" },
    { t: "p", x: `**For:** ${s.forWho}` },
    { t: "h3", x: "What you get" },
    { t: "ul", x: s.gets },
    { t: "h3", x: "What I need from you" },
    { t: "ul", x: s.needs },
    { t: "h3", x: "What is not included" },
    { t: "ul", x: s.notIncluded },
  ];
  const blocks = [...offer, ...p.blocks];
  const toc = headings(blocks);
  const faq = p.faq.map((f) => ({ q: f.q, a: fill(f.a) }));

  return (
    <KbShell back={{ label: "SERVICES", href: "/services" }} label={`PIECE ${s.n} OF ${String(SERVICES.length).padStart(2, "0")}`} side={{ label: "BRIEF", href: "/contact-me" }}>
      <JsonLd
        data={[
          breadcrumbNode([["Services", "/services"], [s.title, `/services/${p.slug}`]]),
          {
            "@type": "Service",
            "@id": serviceId,
            name: s.title,
            description: s.summary,
            url,
            serviceType: s.need,
            areaServed: "Worldwide",
            provider: personRef(),
          },
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: p.title,
            description: p.description,
            inLanguage: "en",
            dateModified: isoDateTime(modified),
            isPartOf: { "@id": WEBSITE_ID },
            mainEntity: { "@id": serviceId },
          },
        ]}
      />
      <div className="kb-col">
        <Crumbs trail={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.title, href: `/services/${p.slug}` }]} />
        <p className="kb-micro" style={{ marginTop: 22 }}>SERVICE {s.n} {'·'} FIXED SCOPE</p>
        <h1 className="kb-h1">{p.h1}</h1>
        <p className="kb-lead"><Inline text={p.lead} /></p>
        <p className="kb-meta"><span>Updated {longDate(modified)}</span></p>

        <div className="kb-facts">
          <div><span className="kb-micro">TYPICAL TIME</span><b>{time}</b></div>
          <div><span className="kb-micro">PRICE</span><b>In writing, before work starts</b></div>
          <div><span className="kb-micro">WORKING</span><b>Remote, from {AVAIL.place} (UTC+5)</b></div>
        </div>
        <p className="kb-meta">
          <span>
            The time comes from the same estimator as the <Link href="/hire#estimate" prefetch={false} style={{ color: "var(--ink)" }}>hire page</Link>. I confirm or adjust it once I have read your brief.
          </span>
        </p>
        <div className="kb-acts">
          <ServiceAsk message={askMessage(s)} need={s.need} prefetch={false} className="kb-btn is-solid">Ask about this</ServiceAsk>
          <Link href="/services" prefetch={false} className="kb-btn">All five services</Link>
        </div>

        <nav className="kb-toc" aria-label="On this page">
          <p className="kb-micro">ON THIS PAGE</p>
          <ol>
            {toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
            <li><a href="#faq-t">Questions people ask</a></li>
          </ol>
        </nav>

        <div className="kb-body">
          <Blocks blocks={blocks} />
        </div>

        <Faq items={faq} />

        <section className="kb-cta" aria-labelledby="cta-t">
          <p className="kb-micro">NO PRICE ON THE PAGE {'·'} A WRITTEN SCOPE FIRST</p>
          <h2 id="cta-t">Want this piece of work?</h2>
          <p>Send a short brief. You get a written scope, a timeline and a price back, and nothing starts until you approve them. Anything outside the scope is agreed separately.</p>
          <div className="kb-acts">
            <ServiceAsk message={askMessage(s)} need={s.need} prefetch={false} className="kb-btn">Ask about this</ServiceAsk>
            <Link href="/contact-me" prefetch={false} className="kb-btn">Send a project brief</Link>
          </div>
        </section>

        <RefList title="See similar work" items={s.proof} />
        <RefList title="See also on this site" items={p.see} />
        <RefList title="The other pieces of work" items={others.map((o) => ({ label: o.h1, href: `/services/${o.slug}` }))} />
        <Ladder
          noun="services"
          labels={["Previous piece of work", "Next piece of work"]}
          prev={prev ? { label: prev.h1, href: `/services/${prev.slug}` } : undefined}
          next={next ? { label: next.h1, href: `/services/${next.slug}` } : undefined}
          hub={{ label: "Back to all services", href: "/services" }}
        />
        <KbFoot />
      </div>
    </KbShell>
  );
}
