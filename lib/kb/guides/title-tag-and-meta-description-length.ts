import type { Guide } from "../types";

const guide: Guide = {
  slug: "title-tag-and-meta-description-length",
  title: "Title Tag and Meta Description Length: What to Aim For",
  description: "A title of 10 to 60 characters and a meta description of 50 to 170 pass the website health check. What each check counts, and how to fix both.",
  h1: "Title tag and meta description length",
  lead: "The free website health check passes a page title of 10 to 60 characters and a meta description of 50 to 170 characters. A shorter or longer one gets a warning, and a missing one fails. These are two of the cheapest fixes on any site: they take minutes and need no design work.",
  checks: ["seo-title", "seo-description"],
  glance: [
    "Title: **10 to 60 characters** passes. Under 10 or over 60 is a warning. No title at all fails.",
    "Meta description: **50 to 170 characters** passes. Under 50 or over 170 is a warning. None at all fails.",
    "The advice the checker gives is a little tighter than the pass band: about 30 to 60 for a title and 70 to 160 for a description.",
    "The whole `<title>` counts, brand name included.",
  ],
  blocks: [
    { t: "h2", x: "What the two checks count" },
    {
      t: "table",
      cap: "Title and description limits in the website health check",
      head: ["Check", "Fail", "Warning", "Pass"],
      rows: [
        ["Page title (`seo-title`)", "No `<title>`, or an empty one", "Under 10 characters, or over 60", "10 to 60 characters"],
        ["Meta description (`seo-description`)", "No description, or an empty `content`", "Under 50 characters, or over 170", "50 to 170 characters"],
      ],
    },
    { t: "p", x: "Both counts are made after the text is tidied: tabs, line breaks and repeated spaces become one space and the ends are trimmed. `Hello   world` is counted as 11 characters. The limits are exact. A title of 60 characters passes and one of 61 gets the warning; a description of 170 passes and one of 171 does not." },
    { t: "h2", x: "Why 60 and 160, and why they are only a guide" },
    { t: "p", x: "Search engines cut a title or a description off when it is too wide for the space, and the width is measured in pixels, not characters. So 60 and 160 are safe rules of thumb, not laws: a title made of narrow letters may fit in more, one with many capital W's may not fit in 60. The checker counts characters because that is easy to count and close enough to warn you early." },
    { t: "p", x: "Two things are worth knowing. A title or description that is too long is not an error for the search engine, it just shows less of it. And a search engine may show a different title or snippet from the one you wrote, if it decides other text on the page describes the page better (Google says so in its own documentation, linked below). The description is still worth writing: it is your one chance to say it in your own words." },
    { t: "h2", x: "How to fix a title" },
    {
      t: "ul",
      x: [
        "**Say what the page is, in the first words.** People read the start of a title, and the end is what gets cut.",
        "**Give every page its own title.** Two pages with the same title look the same in a list of results.",
        "**Leave the brand name off topic pages** when the title is already long. A page about a topic is found by the topic. Keep the brand for the home page and for pages such as contact.",
      ],
    },
    {
      t: "code",
      cap: "In plain HTML",
      x: `<title>Title Tag and Meta Description Length: What to Aim For</title>
<meta name="description" content="A title of 10 to 60 characters and a meta description of 50 to 170 pass the website health check.">`,
    },
    {
      t: "code",
      cap: "In a Next.js page (App Router)",
      x: `export const metadata = {
  title: { absolute: "Services: Web Audit, Tests, Automation | Zaka Ullah Waheed" },
  description: "Five fixed-scope jobs from Zaka Ullah Waheed: a website audit, automated tests, a Next.js site, one workflow and AI quality checks. Written scope first.",
};`,
    },
    { t: "note", title: "A trap with title templates", x: "Many frameworks add the site name to every title for you. The checker counts the whole `<title>` as the browser sees it, so a 52-character title plus a 30-character suffix is 82 and gets a warning. In Next.js, `title: { absolute: \"...\" }` switches the template off for one page. This site uses it on its topic pages for exactly that reason." },
    { t: "h2", x: "A real example from this site" },
    { t: "p", x: "When this site's own pages were first run through the checker, four of them (the tools page, the services page and the two tool pages) had titles of 78 to 100 characters and descriptions of 180 to 260 characters. They were shortened to titles of 54 to 60 characters and descriptions of 144 to 158. Nothing else on those pages changed." },
    { t: "h2", x: "What the check cannot see" },
    {
      t: "ul",
      x: [
        "**JavaScript.** It reads the HTML the server sends. A title set later by a script is not seen, so set it on the server.",
        "**Whether the title is any good.** A 40-character title that says nothing passes. The numbers are the floor, not the goal.",
        "**The rest of the site.** It checks the one address you give it. Run it on the pages that matter, not only the home page.",
      ],
    },
  ],
  faq: [
    {
      q: "How many characters should a title tag be?",
      a: "To pass this check: 10 to 60. As advice, about 30 to 60 with the main words first. Search engines do not have one fixed number, they cut a title by its width on screen.",
    },
    {
      q: "Is a missing meta description really a failure?",
      a: "In this checker, yes: a missing description fails the check. Your page will still be listed, but the search engine chooses the text under the title itself, so you lose the chance to put it in your own words.",
    },
    {
      q: "Does the checker look at the Open Graph title too?",
      a: "No. The tags that control how a link looks when it is shared are a different check. They are explained in the guide on [viewport, canonical, lang, Open Graph and favicon tags](/guides/viewport-canonical-lang-open-graph-and-favicon-tags).",
    },
  ],
  sources: [
    { label: "Google: influencing title links in search results", href: "https://developers.google.com/search/docs/appearance/title-link" },
    { label: "Google: control your snippets in search results", href: "https://developers.google.com/search/docs/appearance/snippet" },
    { label: "MDN: the title element", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title" },
  ],
  see: [
    { label: "Website health audit: a written, ranked list of what to fix", href: "/services/website-health-audit" },
    { label: "Fast marketing website in Next.js, with titles and descriptions set up", href: "/services/nextjs-marketing-website" },
  ],
};

export default guide;
