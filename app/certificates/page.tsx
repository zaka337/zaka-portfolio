import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import ScrollUnlock from "@/components/ScrollUnlock";
import RelatedReading from "@/components/kb/RelatedReading";
import { CREDENTIALS, GROUPS, credentialsOf, type CredentialLink } from "@/lib/certificates";
import { breadcrumbNode, personRef } from "@/lib/seo";
import { SITE_NAME, SITE_URL, SOCIAL } from "@/lib/site";
import "@/components/services/services.css";
import "@/components/certificates/certificates.css";

/* The list is in lib/certificates.ts; how to add to it and what is (and is not) published: docs/CERTIFICATES.md.
   Server rendered, no script of its own. Keep the title under 60 characters and the description under 160:
   search results cut off anything longer. */
const DESC = "Certificates, internship letters and recognition of Zaka Ullah Waheed: Anthropic, Aspire, DigiSkills, Zong 5G and PTE Pakistan, each with its issuer and date.";

export const metadata: Metadata = {
  title: { absolute: `Certificates and Internships | ${SITE_NAME}` },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/certificates` },
  openGraph: {
    title: `Certificates and internships | ${SITE_NAME}`,
    description: "Courses, internship letters and recognition, each with who issued it, when, and a link to check it.",
    url: `${SITE_URL}/certificates`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `Certificates and internships of ${SITE_NAME}` }],
  },
};

/* An outside address and a file in /public open in a new tab; a page of this site is a normal link (never prefetched) */
function DocLink({ link, context }: { link: CredentialLink; context: string }) {
  const outside = /^https?:\/\//.test(link.href);
  const file = !outside && /\.[a-z0-9]+$/i.test(link.href);
  const inner = (
    <>
      {link.label}
      <span className="sr-only">{`, ${context}`}</span>
      <span className="cf-arrow" aria-hidden="true">{outside || file ? "↗" : "→"}</span>
    </>
  );
  return outside || file
    ? <a href={link.href} target="_blank" rel="noopener noreferrer">{inner}</a>
    : <Link href={link.href} prefetch={false}>{inner}</Link>;
}

export default function CertificatesPage() {
  const groups = GROUPS.map((g) => ({ ...g, items: credentialsOf(g.kind) })).filter((g) => g.items.length > 0);

  return (
    <main className="sv-root">
      <ScrollUnlock />
      <JsonLd
        data={[
          breadcrumbNode([["Certificates and internships", "/certificates"]]),
          {
            "@type": "CollectionPage",
            name: `Certificates and internships of ${SITE_NAME}`,
            description: DESC,
            url: `${SITE_URL}/certificates`,
            about: personRef(),
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: CREDENTIALS.length,
              itemListElement: groups.flatMap((g) => g.items).map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `${c.title}, ${c.issuer}`,
                url: `${SITE_URL}/certificates#${c.id}`,
              })),
            },
          },
        ]}
      />

      <nav className="sv-nav">
        <Link href="/" prefetch={false}>{"← "}BACK</Link>
        <span>CERTIFICATES</span>
        <Link href="/resume" prefetch={false}>RESUME {"→"}</Link>
      </nav>

      <header className="sv-hero">
        <p className="sv-micro">{CREDENTIALS.length} DOCUMENTS {"·"} NEWEST FIRST {"·"} EACH WITH ITS ISSUER AND DATE</p>
        <h1 className="sv-h1 cf-h1">
          <span>Certificates</span>
          <span>&amp; proof.</span>
        </h1>
        <p className="sv-lead">Courses, internships and recognition, newest first. Each entry names who issued it and when, and links to the document or to the issuer&apos;s own page where it can be checked. Nothing is listed without a document behind it.</p>
        <p className="sv-jump">
          {groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title} ({g.items.length})</a>)}
        </p>
      </header>

      <div className="cf-groups">
        {groups.map((g, gi) => (
          <section key={g.id} id={g.id} className="cf-group" aria-labelledby={`${g.id}-t`}>
            <Reveal>
              <p className="sv-micro">0{gi + 1}</p>
              <h2 id={`${g.id}-t`} className="sv-h2">{g.title}</h2>
              <p className="sv-lead">{g.lead}</p>
              <ul className="cf-list">
                {g.items.map((c) => (
                  <li key={c.id} id={c.id} className="cf-row">
                    <p className="cf-date">{c.date}</p>
                    <div className="cf-main">
                      <h3 className="cf-title">{c.title}</h3>
                      <p className="cf-issuer">{c.issuer}</p>
                      <p className="cf-sum">{c.summary}</p>
                      <p className="cf-meta">
                        <span className="cf-doc">{c.doc}</span>
                        {(c.facts ?? []).map((f) => <span key={f} className="cf-fact">{f}</span>)}
                      </p>
                    </div>
                    <ul className="cf-links">
                      {c.links.map((l) => (
                        <li key={l.href}><DocLink link={l} context={c.title} /></li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        ))}
      </div>

      <RelatedReading
        title="What the training turned into"
        lead="Plain explanations written from real work: test automation, the QA bugs I found, and how I check a website."
        items={[
          { kind: "service", slug: "playwright-test-automation" },
          { kind: "service", slug: "ai-feature-quality-testing" },
          { kind: "term", slug: "regression-testing" },
          { kind: "term", slug: "flaky-test" },
          { kind: "service", slug: "website-health-audit" },
        ]}
      />

      <section className="sv-end">
        <h2 className="sv-h2">Want to check one?</h2>
        <p className="sv-lead">The IDs and links are on each entry. For anything else, send me a message.</p>
        <p className="sv-end-acts">
          <Link href="/contact-me" prefetch={false} className="sv-btn is-main">Get in touch</Link>
          <Link href="/resume" prefetch={false} className="sv-btn">See the resume</Link>
          <Link href="/tools" prefetch={false} className="sv-btn">All tools and pages</Link>
          <a className="sv-btn" href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn {"↗"}</a>
        </p>
      </section>
    </main>
  );
}
