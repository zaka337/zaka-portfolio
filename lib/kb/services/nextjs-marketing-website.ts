import type { ServicePage } from "../types";

const page: ServicePage = {
  slug: "nextjs-marketing-website",
  id: "website",
  title: "Fast Next.js Marketing Website with the Search Basics Done",
  description: "A responsive Next.js and React marketing site of up to five pages, with titles, descriptions, sitemap and structured data set up, and speed checked.",
  h1: "A fast marketing website in Next.js",
  lead: "A responsive site of up to five pages built in Next.js and React, with the search basics done properly and the speed and accessibility checked before launch, deployed to your own hosting account.",
  blocks: [
    { t: "h2", x: "What \"the search basics\" means" },
    { t: "p", x: "These are the things a site controls itself, and the things that are cheapest to get right at the start and most annoying to fix later. Each one has a guide that explains what it is and how it is checked:" },
    {
      t: "ul",
      x: [
        "**A title and a description for every page**, the right length and with no two pages the same. See [title tag and meta description length](/guides/title-tag-and-meta-description-length).",
        "**A page structure that makes sense:** one main heading, headings in order, a main landmark. See [one h1, heading order and the main landmark](/guides/one-h1-heading-order-and-main-landmark).",
        "**The tags in the head:** viewport, canonical address, language, sharing tags and a favicon. See [viewport, canonical, lang, Open Graph and favicon tags](/guides/viewport-canonical-lang-open-graph-and-favicon-tags).",
        "**A sitemap and a robots.txt**, and nothing set to noindex by mistake. See [why a page is not indexed](/guides/page-not-indexed-robots-txt-sitemap-and-noindex).",
        "**Structured data** that describes only what is on the page. See [JSON-LD structured data errors](/guides/json-ld-structured-data-errors).",
      ],
    },
    {
      t: "code",
      cap: "How the metadata of a page looks in Next.js (from this site's services page)",
      x: `export const metadata: Metadata = {
  title: { absolute: "Services: Web Audit, Tests, Automation | Zaka Ullah Waheed" },
  description: "Five fixed-scope jobs from Zaka Ullah Waheed: a website audit, ...",
  alternates: { canonical: "https://zakaullahwaheed.com/services" },
};`,
    },
    { t: "h2", x: "Fast, and checked" },
    { t: "p", x: "Pages that can be built ahead of time are built ahead of time, so they are served as files from a CDN instead of being put together on every visit. That is how this portfolio's own pages are served, and the reason its server response time is rarely a problem. The speed checks are explained in [slow server response, compression and redirect chains](/guides/slow-server-response-compression-and-redirect-chains). Speed and accessibility are checked before the site goes live." },
    { t: "p", x: "This portfolio is the working example. It is a Next.js site, and its own pages are run through sitepulse, the scanner behind the free [website health check](/tools/site-check), which finds the problems the guides explain. That is how four of its pages were found with titles of 78 to 100 characters and shortened to 54 to 60. You can read how it was built in the [portfolio case study](/projects/portfolio), and see an e-commerce web app in the [GlamourHub case study](/projects/glamourhub)." },
    { t: "h2", x: "What a ranking promise would be worth" },
    { t: "p", x: "Nothing, and I will not make one. A site with the basics done can be found and understood by a search engine. Where it ranks depends on its content, on who links to it and on the competition, which no developer controls. Ongoing SEO campaigns and advertising are not part of this piece." },
  ],
  faq: [
    {
      q: "How many pages do I get?",
      a: "Up to five pages, responsive from phone to wide desktop. A bigger site is a bigger piece of work, and the brief decides it.",
    },
    {
      q: "How long does it take?",
      a: "Typically {time}. That is the same estimate the [hire page](/hire#estimate) gives, and I confirm it after reading your brief.",
    },
    {
      q: "Will my site rank first on Google?",
      a: "No one can promise that. What I do is set up the things a site controls itself: titles, descriptions, sitemap, structured data, speed and accessibility. Where it ranks then depends on your content, links and competition.",
    },
    {
      q: "Do I need to have the text and images ready?",
      a: "I need your text and images, or a short call to shape them, and designs or a clear reference to follow. Design help is possible and adds time. Writing all of your copy is not included.",
    },
    {
      q: "Where will the site live?",
      a: "On your own hosting account. The site is deployed to it, and the code goes in your repository, so you are not tied to me.",
    },
    {
      q: "Can it take payments or have user accounts?",
      a: "Not in this piece. Online payments and user accounts are bigger pieces: ask, and we will shape it separately.",
    },
  ],
  see: [
    { label: "Guides to the checks a finished site should pass", href: "/guides" },
    { label: "Portfolio case study: how this site was built", href: "/projects/portfolio" },
    { label: "GlamourHub case study", href: "/projects/glamourhub" },
  ],
};

export default page;
