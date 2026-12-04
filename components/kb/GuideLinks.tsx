import Link from "next/link";
import { CHECK_COUNT, GUIDES } from "@/lib/kb/guides";
import { SERVICE_PAGES } from "@/lib/kb/services";

/* The block on /tools/site-check that leads to the guides and to the audit. A server component, rendered into the page
   as plain links: the checker itself is a client component, so this is passed in as its children and adds no script. */

export default function GuideLinks() {
  const audit = SERVICE_PAGES.find((s) => s.id === "audit");
  const website = SERVICE_PAGES.find((s) => s.id === "website");
  return (
    <section className="sc-guides" aria-labelledby="sc-guides-t">
      <p className="sc-micro">WHAT THE CHECKS MEAN</p>
      <h2 id="sc-guides-t" className="sc-h2">A guide for every check.</h2>
      <p className="sc-lead">
        Each of the {CHECK_COUNT} checks has a plain explanation: the exact rule it applies, what it cannot see, and the line that fixes it. They are grouped into {GUIDES.length} short guides, from the simplest fix to the hardest.
      </p>
      <ol className="sc-guide-list">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} prefetch={false}>
              <span>{g.h1}</span>
              <i>{g.checks.length} {g.checks.length === 1 ? "CHECK" : "CHECKS"}</i>
            </Link>
          </li>
        ))}
      </ol>
      <p className="sc-note">
        <Link href="/guides">All the guides, with the score explained</Link>
        {audit ? <>{'. Want a person to go through the results? '}<Link href={`/services/${audit.slug}`}>The website health audit</Link>{' is a written, ranked list of fixes for your site.'}</> : null}
        {website ? <>{' If the answer is a rebuild: '}<Link href={`/services/${website.slug}`}>a fast marketing website in Next.js</Link>{'.'}</> : null}
      </p>
    </section>
  );
}
