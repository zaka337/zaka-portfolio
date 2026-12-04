import type { Guide } from "../types";

const guide: Guide = {
  slug: "viewport-canonical-lang-open-graph-and-favicon-tags",
  title: "Viewport, Canonical, Lang, Open Graph and Favicon Tags",
  description: "Six small tags in the head of a page, what the website health check wants from each one, the exact pass and warning rules, and the line that fixes it.",
  h1: "Viewport, canonical, lang, Open Graph and favicon tags",
  lead: "Six small tags in the head of a page are checked by the website health check: the viewport tag, a second rule that keeps pinch zoom working, the page language, the canonical address, the Open Graph tags that decide how a shared link looks, and the favicon. A missing viewport tag is the only one that fails outright, and zoom is blocked by a fail too. Every fix is one line.",
  checks: ["seo-viewport", "a11y-zoom", "seo-lang", "seo-canonical", "seo-social", "seo-favicon"],
  glance: [
    "**Viewport:** missing fails. Present but without `width=device-width` is a warning.",
    "**Pinch zoom:** `user-scalable=no` or a `maximum-scale` below 2 fails.",
    "**Language:** a missing `lang` on `<html>`, or a value that is not a language code such as `en`, `en-GB` or `ur`, is a warning.",
    "**Canonical, Open Graph, favicon:** a missing or invalid one is a warning. None of them can fail the page.",
  ],
  blocks: [
    { t: "h2", x: "What each check looks at" },
    {
      t: "table",
      cap: "Head tag checks in the website health check",
      head: ["Check", "Fail", "Warning", "Pass"],
      rows: [
        ["Mobile viewport (`seo-viewport`)", "No viewport meta tag", "A viewport without `width=device-width`", "`width=device-width` is there"],
        ["Pinch zoom allowed (`a11y-zoom`)", "`user-scalable=no` (or 0), or `maximum-scale` below 2", "Never a warning", "Zoom is not blocked. No viewport tag: skipped."],
        ["Page language (`seo-lang`)", "Never fails", "No `lang` on `<html>`, or a value that is not a code like `en` or `en-GB`", "A valid code"],
        ["Canonical address (`seo-canonical`)", "Never fails", "No canonical link, or an href that is not a full http or https address", "A canonical link with a valid address"],
        ["Social sharing tags (`seo-social`)", "Never fails", "Any of `og:title`, `og:description`, `og:image` missing or empty", "All three set"],
        ["Favicon (`seo-favicon`)", "Never fails", "No icon link and no `/favicon.ico`", "An icon link, or `/favicon.ico` answers 200"],
      ],
    },
    { t: "h2", x: "Viewport and pinch zoom" },
    { t: "p", x: "Without a viewport tag a phone shows the page as a tiny desktop page, zoomed out. The fix is one tag, and it should not switch zoom off: the zoom check fails a page that sets `user-scalable=no` or caps `maximum-scale` below 2, because people who need larger text rely on pinching." },
    {
      t: "code",
      cap: "A viewport tag that passes both checks",
      x: `<meta name="viewport" content="width=device-width, initial-scale=1">`,
    },
    { t: "p", x: "A cap of exactly 2 passes. The rule matches the WCAG requirement that text can be enlarged to 200 percent without special tools (linked below)." },
    { t: "h2", x: "Page language" },
    { t: "p", x: "The `lang` attribute tells browsers, search engines and screen readers which language the page is in. A screen reader uses it to choose the voice, so a page in the wrong language is read badly. The checker accepts a two or three letter code with optional parts, such as `en`, `ur` or `en-GB`. A word such as `english` is a warning." },
    {
      t: "code",
      x: `<html lang="en">`,
    },
    { t: "h2", x: "Canonical address" },
    { t: "p", x: "A canonical link tells search engines which address is the real one when the same page can be reached in several ways: with and without www, over http and https, or with tracking parameters on the end. Search engines treat it as a strong hint, not an order." },
    {
      t: "code",
      cap: "In the head of the page, or in Next.js metadata",
      x: `<link rel="canonical" href="https://zakaullahwaheed.com/services">

export const metadata = {
  alternates: { canonical: "https://zakaullahwaheed.com/services" },
};`,
    },
    { t: "p", x: "The checker reads the first canonical link on the page and accepts a relative address by turning it into a full one. It only confirms that the result is a valid http or https address. It does not check that the address is the right page, so a canonical that points somewhere else passes. That check is yours to make." },
    { t: "p", x: "This site is an example of a canonical that had to move. In December 2026 it moved to its own domain: every page's canonical address changed to the new domain, and the old address was set to redirect there permanently." },
    { t: "h2", x: "Open Graph tags" },
    { t: "p", x: "Open Graph tags decide the title, description and picture that appear when a link is pasted into LinkedIn, WhatsApp, Slack and similar apps. All three are needed for a pass. A picture of 1200 by 630 pixels is the usual size, and it is what this site uses." },
    {
      t: "code",
      cap: "The three tags",
      x: `<meta property="og:title" content="Services">
<meta property="og:description" content="Five fixed-scope pieces of work, each with a written scope.">
<meta property="og:image" content="https://zakaullahwaheed.com/opengraph-image">`,
    },
    { t: "h2", x: "Favicon" },
    { t: "p", x: "The favicon is the small icon in browser tabs and bookmarks. The check passes if the page has a `<link rel=\"icon\">` (a `rel` of `shortcut icon` counts too, because the checker reads each word of `rel`) or if `/favicon.ico` answers. An `apple-touch-icon` link alone does not count. In a Next.js app, a file called `icon.png`, `icon.svg` or `icon.tsx` in the `app` folder adds the tag for you." },
    {
      t: "note",
      title: "What these checks cannot see",
      x: "They read the HTML the server sends, so a tag added later by a script is missed. They confirm a tag exists, not that it is right: a canonical that points at the wrong page, an Open Graph image that returns an error, or a favicon file that is empty all pass.",
    },
  ],
  faq: [
    {
      q: "Is a missing viewport tag a fail or a warning?",
      a: "A fail. A page with no viewport tag shows zoomed out on a phone, so the checker treats it as broken for mobile. A viewport tag that exists but has no `width=device-width` is only a warning.",
    },
    {
      q: "Is it bad to set maximum-scale=1 on a mobile site?",
      a: "For the zoom check it fails the page. Pinch zoom is how many people enlarge text. If a design breaks when the page is zoomed, the design needs fixing, not the zoom switched off.",
    },
    {
      q: "Does every page need its own canonical link?",
      a: "Yes. A canonical set once for the whole site would point every page at the same address. Set it per page, to that page's own full address.",
    },
  ],
  sources: [
    { label: "MDN: using the viewport meta tag", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport" },
    { label: "W3C: resize text, WCAG 2.2 success criterion 1.4.4", href: "https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html" },
    { label: "Google: how to specify a canonical URL", href: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls" },
    { label: "The Open Graph protocol", href: "https://ogp.me/" },
  ],
  see: [
    { label: "Website health audit: checked by the tool and by hand", href: "/services/website-health-audit" },
    { label: "A fast marketing website in Next.js, with these tags set up", href: "/services/nextjs-marketing-website" },
  ],
};

export default guide;
