import type { Guide } from "../types";

const guide: Guide = {
  slug: "page-not-indexed-robots-txt-sitemap-and-noindex",
  title: "Page Not Indexed? robots.txt, Sitemap, Noindex and Status",
  description: "Why a page may stay out of search results: its status code, a noindex tag, a robots.txt block or no sitemap. What the health check tests and how to fix each.",
  h1: "Page not indexed? Status, noindex, robots.txt and sitemap",
  lead: "Four checks ask whether a search engine can find and keep a page: does it answer with a normal 200, does anything say noindex, does robots.txt block the whole site, and is there an XML sitemap. A blocked site fails, a page that tells search engines to skip it gets a warning, and an error page fails. These are the first things to rule out when a page does not show up.",
  checks: ["seo-status", "seo-indexable", "seo-robots-txt", "seo-sitemap"],
  glance: [
    "**Status:** 200 to 299 passes. A redirect that cannot be followed to a page is a warning. Anything else, a 404 or a 500, fails.",
    "**Noindex:** a `noindex` in the robots meta tag or in an `X-Robots-Tag` header is a warning.",
    "**robots.txt:** `User-agent: *` followed by `Disallow: /` fails. A missing file, a non-200 answer or an HTML page in its place is a warning.",
    "**Sitemap:** found at `/sitemap.xml` or through a `Sitemap:` line in robots.txt. If it is missing or not XML, a warning.",
  ],
  blocks: [
    { t: "h2", x: "What each check looks at" },
    {
      t: "table",
      cap: "Indexing checks in the website health check",
      head: ["Check", "Fail", "Warning", "Pass"],
      rows: [
        ["Page loads (`seo-status`)", "Any status outside 200 to 399, such as 404 or 500", "A 3xx answer that could not be followed to a page", "200 to 299"],
        ["Page can be indexed (`seo-indexable`)", "Never fails", "`noindex` in `<meta name=\"robots\">` or in the `X-Robots-Tag` header", "Neither says noindex"],
        ["robots.txt (`seo-robots-txt`)", "`User-agent: *` then `Disallow: /`", "File missing, not answering 200, or an HTML page", "Present and not blocking everything"],
        ["XML sitemap (`seo-sitemap`)", "Never fails", "No sitemap, or one that is not XML", "A sitemap with its number of addresses"],
      ],
    },
    { t: "h2", x: "Work through them in this order" },
    {
      t: "ol",
      x: [
        "**Does the page answer 200?** A page that answers 404 or 500 will not be kept. Open it in a private window and look at the status in your browser's network tab.",
        "**Is there a noindex?** Look for `<meta name=\"robots\" content=\"noindex\">` in the HTML and an `X-Robots-Tag` header in the response. Staging settings that are copied to the live site are the usual cause.",
        "**Does robots.txt block it?** Open `/robots.txt` on your site. `Disallow: /` under `User-agent: *` blocks everything, and it is a classic mistake at launch.",
        "**Is there a sitemap, and does it list the page?** A sitemap helps a search engine find pages, but it does not make it keep them.",
        "**Does any other page link to it?** The checker cannot see this one, and it matters. A page that nothing links to is hard to find. Link to it from a page that already gets visitors.",
      ],
    },
    { t: "h2", x: "Noindex and robots.txt are not the same thing" },
    { t: "p", x: "A noindex tag says: you may visit this page, but do not list it. A robots.txt rule says: do not visit this page. They answer different questions. If you block a page in robots.txt, a search engine cannot read a noindex on it, and the address can still be listed if other sites link to it. To keep a page out of results, leave it crawlable and give it a noindex (Google explains this in the documentation linked below)." },
    { t: "p", x: "The checker treats them as separate checks for that reason. A `noindex` is a warning rather than a fail because it is often exactly what you want, for a thank-you page or a staging copy." },
    { t: "h2", x: "A real robots.txt, from this site" },
    { t: "p", x: "This is what this site's own robots.txt says. It allows everything, blocks three paths that are not pages for search (a redirect, an internal page and the API), and names the sitemap:" },
    {
      t: "code",
      cap: "zakaullahwaheed.com/robots.txt",
      x: `User-Agent: *
Allow: /
Disallow: /whatsapp
Disallow: /backstage
Disallow: /api/

Host: https://zakaullahwaheed.com
Sitemap: https://zakaullahwaheed.com/sitemap.xml`,
    },
    { t: "p", x: "In a Next.js app, `app/robots.ts` and `app/sitemap.ts` produce these two files. The sitemap lists each address with a `lastModified` date. A date that is the same on every page, or that changes on every visit, tells a crawler nothing, so it learns to ignore it. This site's sitemap dates each page by the day its own content last changed." },
    { t: "h2", x: "What the checks cannot see" },
    {
      t: "ul",
      x: [
        "**Only the shape `User-agent: *` followed by `Disallow: /` is recognised** as a full block. A rule for one crawler, such as Googlebot, or a long list of paths is not flagged.",
        "**`<meta name=\"robots\" content=\"none\">`** means noindex and nofollow together, and the noindex check does not detect it. Neither does a `googlebot` meta tag.",
        "**It does not know whether the page is actually in Google.** For that, the page indexing report in Google Search Console tells you the reason Google gives for each address.",
        "**The sitemap is not validated.** The checker confirms it is XML and counts the `<loc>` entries. It does not check that the addresses work.",
      ],
    },
  ],
  faq: [
    {
      q: "Why is my page \"crawled, currently not indexed\" or \"discovered, currently not indexed\"?",
      a: "These are Google Search Console statuses, and the health check cannot see them. They usually mean Google found the page but did not think it worth keeping yet. Rule out the four checks on this page first, then link to the page from a stronger page of your own site and make sure it has something of its own to say.",
    },
    {
      q: "Is a missing robots.txt a problem?",
      a: "Crawlers treat a missing file as permission to crawl everything, so it is not a block. The checker still gives a warning, because a robots.txt that points to your sitemap is useful and easy to add.",
    },
    {
      q: "Does a sitemap guarantee my pages are indexed?",
      a: "No. A sitemap tells a search engine which addresses you want it to know about. Whether it keeps them is its own decision.",
    },
  ],
  sources: [
    { label: "Google: introduction to robots.txt", href: "https://developers.google.com/search/docs/crawling-indexing/robots/intro" },
    { label: "Google: block search indexing with noindex", href: "https://developers.google.com/search/docs/crawling-indexing/block-indexing" },
    { label: "Google: build and submit a sitemap", href: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" },
  ],
  see: [
    { label: "Website health audit: a written, ranked list of what to fix", href: "/services/website-health-audit" },
    { label: "A fast marketing website in Next.js, with sitemap and robots set up", href: "/services/nextjs-marketing-website" },
  ],
};

export default guide;
