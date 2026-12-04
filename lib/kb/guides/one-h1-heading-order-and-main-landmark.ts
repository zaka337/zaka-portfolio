import type { Guide } from "../types";

const guide: Guide = {
  slug: "one-h1-heading-order-and-main-landmark",
  title: "One H1, Heading Order and the Main Landmark: How to Fix",
  description: "The website health check wants one h1, headings that go down one level at a time, and a main element. What each check counts and how to fix it.",
  h1: "One h1, heading order and the main landmark",
  lead: "Three checks look at the outline of a page. It should have exactly one h1, the headings under it should go down one level at a time (h2, then h3, never h2 then h4), and the page's own content should sit inside one main element. A missing h1 fails; the other two only warn.",
  checks: ["seo-h1", "a11y-headings", "a11y-landmarks"],
  glance: [
    "**h1:** none fails, exactly one passes, two or more is a warning.",
    "**Heading order:** a warning for every place where a heading is more than one level deeper than the one before it (h2 then h4). Going back up (h4 then h2) is fine.",
    "**Main landmark:** a warning if the page has no `<main>` element and no `role=\"main\"`.",
    "A page with no headings skips the order check.",
  ],
  blocks: [
    { t: "h2", x: "What the three checks look at" },
    {
      t: "table",
      cap: "Page outline checks in the website health check",
      head: ["Check", "Fail", "Warning", "Pass"],
      rows: [
        ["One main heading (`seo-h1`)", "No `<h1>` at all", "Two or more `<h1>` elements (the first five are listed)", "Exactly one"],
        ["Heading order (`a11y-headings`)", "Never fails", "Any heading more than one level below the previous one, for example h2 then h4", "Every step down is one level"],
        ["Main landmark (`a11y-landmarks`)", "Never fails", "No `<main>` and no `role=\"main\"`", "One of them exists"],
      ],
    },
    { t: "p", x: "The order check reads every heading from `h1` to `h6` in the order they appear in the HTML. The first heading can be any level. After that, only a step of more than one level down counts as a jump: `h2` then `h3` is fine, `h3` then `h2` is fine, `h2` then `h4` is flagged." },
    { t: "h2", x: "One h1" },
    { t: "p", x: "The h1 is the name of the page. It does not have to be the same as the title tag, but it should say the same thing in plain words. A page with several h1 elements still loads and works, but the checker warns, because a page with one clear main heading is easier to scan and to move through with a screen reader." },
    { t: "p", x: "In an app built from components the usual cause of two h1 elements is a banner component and a page component that each render one. Decide which one names the page and change the other to an h2." },
    {
      t: "code",
      cap: "An outline that passes",
      x: `<main>
  <h1>Title tag and meta description length</h1>
  <h2>What the two checks count</h2>
  <h2>How to fix a title</h2>
    <h3>In plain HTML</h3>
    <h3>In Next.js</h3>
  <h2>What the check cannot see</h2>
</main>`,
    },
    { t: "h2", x: "Heading order" },
    { t: "p", x: "People who use a screen reader often move through a page by its headings, the way a sighted reader looks at the bold lines. When the level jumps from h2 to h4 it sounds as if a section is missing. The fix is almost never to move text around: choose the level that matches the outline, and use CSS for the size." },
    { t: "note", title: "Size is CSS, level is meaning", x: "If a design needs a small heading in the middle of a section, use an h3 and style it small. Using an h5 because it looks right is what causes most jumps." },
    { t: "h2", x: "The main landmark" },
    { t: "p", x: "A `<main>` element marks the content that belongs to this page, as opposed to the navigation, header and footer around it. Keyboard and screen reader users can jump straight to it. Use one per page and keep the navigation outside it." },
    {
      t: "code",
      cap: "A page with a main landmark",
      x: `<body>
  <header>...site name and navigation...</header>
  <main>
    <h1>The page's own content starts here</h1>
  </main>
  <footer>...</footer>
</body>`,
    },
    {
      t: "note",
      title: "What these checks cannot see",
      x: "A heading that is hidden with CSS still counts, because the checker reads the HTML and not the screen. Headings added later by JavaScript are not seen. The landmark check only asks whether a main element exists: it does not notice two of them, which is invalid. And none of them judge whether the heading text is any good.",
    },
  ],
  faq: [
    {
      q: "Can a page have more than one h1?",
      a: "It will still work, but this checker warns on two or more. One clear main heading is the safest choice for search engines and screen readers. If you need more top-level headings, make the others h2.",
    },
    {
      q: "Does the h1 have to match the title tag?",
      a: "No. The title is the headline in search results and browser tabs, and the h1 is the headline on the page. They should say the same thing, but they do not need the same words. Limits for the title are in the guide on [title tag and meta description length](/guides/title-tag-and-meta-description-length).",
    },
    {
      q: "Is skipping a heading level really a problem?",
      a: "The main reason to avoid it is people who move through a page by its headings with a screen reader: a jump looks like a missing section. It is a warning in this checker, never a failure.",
    },
  ],
  sources: [
    { label: "MDN: the heading elements, h1 to h6", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements" },
    { label: "MDN: the main element", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/main" },
    { label: "W3C WAI: headings tutorial", href: "https://www.w3.org/WAI/tutorials/page-structure/headings/" },
  ],
  see: [
    { label: "Website health audit: a written, ranked list of what to fix", href: "/services/website-health-audit" },
    { label: "A fast marketing website in Next.js, with the page structure done properly", href: "/services/nextjs-marketing-website" },
  ],
};

export default guide;
