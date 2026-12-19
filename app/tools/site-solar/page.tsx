import Link from "next/link";
import { GUIDES } from "@/lib/kb/guides";
import SiteSolar from "@/components/solar/SiteSolar";

export default function SiteSolarPage() {
  // the explanation below the scene is rendered on the server: plain text and links, readable without the 3D view
  return (
    <SiteSolar>
      <section className="sl-more">
        <p className="sl-eyebrow">HOW TO READ IT</p>
        <h2>One sun, five planets, one scanner.</h2>
        <p>The sun is the website you typed in. Each planet is one group of checks run by sitepulse, the open-source scanner behind the <Link href="/tools/site-check">free website health check</Link>: performance (4 checks), accessibility (6), security (12), SEO (13) and links (1), 36 in all. A planet with a storm has a warning or a failure in its group, and the bigger the storm, the lower the group scored. The satellite is the scanner: it tours the planets while it works and then flies to the one that needs the most attention.</p>
        <p>The scene is only a different view of the same result. Below it you get the whole result as a plain list, with a fix for every problem and a link to the guide that explains the exact rule. The scanner reads the HTML one address sends, so it cannot prove a site is secure or accessible: treat a storm as a prompt to look, not a verdict. It checks public websites only, keeps no record of what you scan, and the 3D scene is drawn from maths in your browser, with nothing downloaded for it.</p>
        <p>Want someone to fix what it finds? <Link href="/services/website-health-audit">See the written website health audit</Link>{", or "}<Link href="/contact-me">send a project brief</Link>{"."}</p>
      </section>
      <section className="sl-more sl-guides" aria-labelledby="sl-guides-t">
        <p className="sl-eyebrow">WHAT THE CHECKS MEAN</p>
        <h2 id="sl-guides-t">A guide for every check.</h2>
        <ol>
          {GUIDES.map((g) => (
            <li key={g.slug}><Link href={`/guides/${g.slug}`} prefetch={false}>{g.h1}</Link></li>
          ))}
        </ol>
        <p><Link href="/guides">All the guides</Link>{" | "}<Link href="/tools">All tools</Link></p>
      </section>
    </SiteSolar>
  );
}
