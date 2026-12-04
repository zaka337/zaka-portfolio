import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Crumbs, Faq, KbFoot, KbShell, RefList } from "@/components/kb/Parts";
import { TERMS } from "@/lib/kb/glossary";
import { dateOf } from "@/lib/pageDates";
import { breadcrumbNode } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/* The QA glossary: a short list of testing words this site can explain with its own examples. */

const TITLE = "QA Glossary: Testing Terms Explained With Real Examples";
const DESC = `${TERMS.length} testing terms explained with real examples from a QA challenge, a scanner and an AI test runner: regression, boundary values, double-submit and flaky tests.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/glossary` },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESC,
    url: `${SITE_URL}/glossary`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `QA glossary by ${SITE_NAME}` }],
  },
};

const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const FAQ = [
  {
    q: "Why only six terms?",
    a: "Because a term is only here when this site has something of its own to show for it: one of the six bugs in the [QA challenge](/qa-challenge), the visual check in the [Zong Health Scanner](/projects/zong-health-scanner), or the repeated runs of [llmcheck](/tools/llmcheck). A longer list of definitions copied from elsewhere would help nobody.",
  },
  {
    q: "Can I try these ideas on a real example?",
    a: "Yes. The [QA challenge](/qa-challenge) hides six bugs in a made-up checkout. Four of the terms here are about those bugs, and after you find each one the page shows the Playwright check that would catch it.",
  },
];

export default function GlossaryPage() {
  const modified = dateOf("/glossary");
  return (
    <KbShell back={{ label: "HOME", href: "/" }} label="QA GLOSSARY" side={{ label: "QA CHALLENGE", href: "/qa-challenge" }}>
      <JsonLd
        data={[
          breadcrumbNode([["QA glossary", "/glossary"]]),
          {
            "@type": "DefinedTermSet",
            "@id": `${SITE_URL}/glossary`,
            name: "QA glossary",
            url: `${SITE_URL}/glossary`,
            hasDefinedTerm: TERMS.map((t) => ({ "@type": "DefinedTerm", name: t.term, url: `${SITE_URL}/glossary/${t.slug}` })),
          },
        ]}
      />
      <div className="kb-col">
        <Crumbs trail={[{ label: "Home", href: "/" }, { label: "QA glossary", href: "/glossary" }]} />
        <p className="kb-micro" style={{ marginTop: 22 }}>QA GLOSSARY {'·'} {TERMS.length} TERMS</p>
        <h1 className="kb-h1">QA glossary</h1>
        <p className="kb-lead">
          Testing words, explained with things this site has built: the six bugs of the QA challenge, the visual check in the Zong Health Scanner, and the repeated runs of llmcheck. Each page says what the term means, shows a real example, and shows the check that would catch it. They run from the simplest idea to the one that takes the most thought.
        </p>
        <p className="kb-meta"><span>Updated {longDate(modified)}</span></p>

        <ol className="kb-list">
          {TERMS.map((t, i) => (
            <li key={t.slug}>
              <Link href={`/glossary/${t.slug}`} prefetch={false}>
                <span className="kb-n">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <b>{t.term}</b>
                  <span className="kb-d">{t.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <Faq items={FAQ} title="About this glossary" />
        <RefList
          title="See also on this site"
          items={[
            { label: "QA challenge: find six bugs in a made-up checkout", href: "/qa-challenge" },
            { label: "Automated tests for your web app, run on every push", href: "/services/playwright-test-automation" },
            { label: "Guides to the checks of the free website health check", href: "/guides" },
          ]}
        />
        <KbFoot />
      </div>
    </KbShell>
  );
}
