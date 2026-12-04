import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CheckCta, Crumbs, Faq, KbFoot, KbShell, RefList } from "@/components/kb/Parts";
import { CATEGORY_NAME, CHECK_COUNT, GUIDES, TOTAL_WEIGHT, guideForCheck } from "@/lib/kb/guides";
import { dateOf } from "@/lib/pageDates";
import { breadcrumbNode } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { CHECKS } from "@/lib/sitepulse/checks";
import { SITEPULSE } from "@/lib/sitepulseLinks";

/* The list of guides to the checks of the free website health check, and the one place that explains the score.
   The table of checks and their points is read from the scanner itself (lib/sitepulse), so it cannot drift from the tool. */

const TITLE = `Website Health Check Guides: What Each of ${CHECK_COUNT} Checks Means`;
const DESC = `${GUIDES.length} guides to the ${CHECK_COUNT} checks of the free website health check: what each one means, the exact limits, how to fix it and what it cannot see.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESC,
    url: `${SITE_URL}/guides`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `Website health check guides by ${SITE_NAME}` }],
  },
};

const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const FAQ = [
  {
    q: "How is the score worked out?",
    a: "Every check has a weight. A pass earns all of it, a warning earns half and a failure earns none. A check that does not apply to the page, such as form labels on a page with no forms, is left out of the sum and does not count for or against you. The score is the points earned out of the points possible, from 0 to 100. The grades are A from 90, B from 80, C from 70, D from 55, and F below that.",
  },
  {
    q: "Are the weights official?",
    a: "No. They are the opinions of the scanner's author: HTTPS counts 10 and a favicon counts 1. Each weight is in one place in the scanner's source, so anyone who disagrees can change it.",
  },
  {
    q: "Is the free check really free, and is anything stored?",
    a: "Yes to free. Nothing is stored: the address you type is used to run the checks and the result is shown to you. The page about the tool says the same.",
  },
  {
    q: "Can I run the same checks myself?",
    a: `Yes. The scanner behind the free tool is open source and is called sitepulse. From a terminal: \`${SITEPULSE.cli}\`. Its source is on [GitHub](${SITEPULSE.repo}).`,
  },
];

export default function GuidesPage() {
  const modified = dateOf("/guides");
  const groups = Object.keys(CATEGORY_NAME).map((cat) => ({
    cat,
    name: CATEGORY_NAME[cat],
    points: CHECKS.filter((c) => c.category === cat).reduce((n, c) => n + c.weight, 0),
  }));

  return (
    <KbShell back={{ label: "HOME", href: "/" }} label="GUIDES" side={{ label: "FREE CHECK", href: "/tools/site-check" }}>
      <JsonLd
        data={[
          breadcrumbNode([["Guides", "/guides"]]),
          {
            "@type": "ItemList",
            name: "Website health check guides",
            itemListElement: GUIDES.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.h1, url: `${SITE_URL}/guides/${g.slug}` })),
          },
        ]}
      />
      <div className="kb-col">
        <Crumbs trail={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }]} />
        <p className="kb-micro" style={{ marginTop: 22 }}>WEBSITE HEALTH CHECK {'·'} {GUIDES.length} GUIDES</p>
        <h1 className="kb-h1">Website health check guides</h1>
        <p className="kb-lead">
          The free website health check runs {CHECK_COUNT} checks on security, search, speed, accessibility and links. These {GUIDES.length} guides explain every one of them: what it looks at, the exact point where a pass turns into a warning or a fail, how to fix it, and what it cannot see. They are ordered from the fixes that take a minute to the ones that take thought, so you can start at the top.
        </p>
        <p className="kb-meta"><span>Updated {longDate(modified)}</span></p>

        <div className="kb-body">
          <h2 id="score">How the score is worked out</h2>
          <p>Each check is worth between 1 and 10 points, and all {CHECK_COUNT} together are worth {TOTAL_WEIGHT}. A pass earns the whole weight, a warning half and a failure none. A check that does not apply to a page is left out, so the score is the points earned out of the points possible, from 0 to 100.</p>
          <p>
            By group: {groups.map((g) => `${g.name.toLowerCase()} ${g.points}`).join(", ")} (of {TOTAL_WEIGHT}). HTTPS is the heaviest single check at 10 points; the page title, the meta description and the page loading are worth 5 or 6 each.
          </p>

          <h2 id="guides">The guides, easiest fix first</h2>
        </div>
        <ol className="kb-list">
          {GUIDES.map((g, i) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} prefetch={false}>
                <span className="kb-n">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <b>{g.h1}</b>
                  <span className="kb-d">{g.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="kb-body">
          <h2 id="all-checks">All {CHECK_COUNT} checks, and the guide for each</h2>
        </div>
        <div className="kb-tablewrap" role="region" aria-label={`All ${CHECK_COUNT} checks with their points and guides`} tabIndex={0}>
          <table>
            <caption>Every check of the website health check, the points it carries and where it is explained</caption>
            <thead><tr><th scope="col">Check</th><th scope="col">Group</th><th scope="col">Points</th><th scope="col">Guide</th></tr></thead>
            <tbody>
              {CHECKS.map((c) => {
                const g = guideForCheck(c.id);
                return (
                  <tr key={c.id}>
                    <th scope="row">{c.title}</th>
                    <td>{CATEGORY_NAME[c.category] ?? c.category}</td>
                    <td>{c.weight}</td>
                    <td>{g ? <Link href={`/guides/${g.slug}`} prefetch={false}>{g.h1}</Link> : "Not covered yet"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <Faq items={FAQ} title="About the score and the tool" />
        <RefList
          title="See also on this site"
          items={[
            { label: "Website health audit: the same checks, plus a written, ranked list of what to fix", href: "/services/website-health-audit" },
            { label: "QA glossary: the testing words these pages and the QA challenge use", href: "/glossary" },
            { label: "All free tools and services", href: "/tools" },
          ]}
        />
        <CheckCta />
        <KbFoot />
      </div>
    </KbShell>
  );
}
