import type { ServicePage } from "../types";

const page: ServicePage = {
  slug: "website-health-audit",
  id: "audit",
  title: "Website Health Audit: Written, Ranked Fixes for Your Site",
  description: "A website health audit: your live site checked for security headers, search basics, speed, accessibility and broken links, with a ranked list of fixes.",
  h1: "Website health audit",
  lead: "A website health audit is a written, ranked list of what is wrong with a live site and exactly how to fix each thing. I run your site through the same 35 checks as the free website health check, go through it by hand, and give you the report with a walkthrough call.",
  blocks: [
    { t: "h2", x: "What the audit covers" },
    { t: "p", x: "The report has five parts, the same five groups the free tool scores. Each group has its own explainer, so you can see what a finding means before you buy anything:" },
    {
      t: "table",
      cap: "The five parts of the audit and the guides that explain them",
      head: ["Part of the report", "Checks in the free tool", "What the guides explain"],
      rows: [
        ["Security headers", "11", "[HTTPS and HSTS](/guides/https-redirect-hsts-and-mixed-content), [headers and cookie flags](/guides/security-headers-and-cookie-flags), [Content-Security-Policy](/guides/content-security-policy-unsafe-inline-and-nonces)"],
        ["Search basics", "13", "[titles and descriptions](/guides/title-tag-and-meta-description-length), [head tags](/guides/viewport-canonical-lang-open-graph-and-favicon-tags), [indexing](/guides/page-not-indexed-robots-txt-sitemap-and-noindex), [structured data](/guides/json-ld-structured-data-errors)"],
        ["Speed hints", "4", "[server response, compression and redirects](/guides/slow-server-response-compression-and-redirect-chains)"],
        ["Accessibility basics", "6", "[names for images, fields and links](/guides/image-alt-text-form-labels-and-link-names), [headings and landmarks](/guides/one-h1-heading-order-and-main-landmark)"],
        ["Broken links", "1", "[what counts as a broken link](/guides/what-counts-as-a-broken-link)"],
      ],
    },
    { t: "h2", x: "How it differs from running the free check yourself" },
    { t: "p", x: "The [free website health check](/tools/site-check) is automatic and fast. It reads the HTML one address sends, tries a sample of the links on that page, and gives a score. That is useful, and it has limits that its own guides state openly: it does not see what JavaScript adds after the page loads, it does not judge whether a title or an alt text is any good, and it looks at one page at a time." },
    { t: "p", x: "The audit starts from the same checks and adds a person. Every finding is ranked by how much it matters, because a missing favicon and a missing HTTPS redirect are not the same size of problem, and each one comes with the exact fix, not a general hint." },
    { t: "h2", x: "What a finding looks like" },
    { t: "p", x: "The free tool gives each check a result, a plain message and a fix. This is the wording it uses for a missing HSTS header, for example:" },
    {
      t: "code",
      cap: "From the scanner's own wording (the audit report is written for your site and ranks the findings)",
      x: `Strict-Transport-Security (HSTS)   fail
  No Strict-Transport-Security header.
  Fix: Send \`Strict-Transport-Security: max-age=31536000; includeSubDomains\` on every HTTPS response.`,
    },
    { t: "h2", x: "From the audit to the fixes" },
    { t: "p", x: "The audit ends with the report and a call to go through it together. Making the fixes is a separate piece of work, quoted separately, and you can also hand the report to your own developers. If the list is about the site itself being slow, thin or hard to find, [a fast Next.js marketing site](/services/nextjs-marketing-website) is the piece that rebuilds it. If the list shows that things keep breaking, [automated tests](/services/playwright-test-automation) are what keep fixed things fixed." },
  ],
  faq: [
    {
      q: "What exactly do I get at the end?",
      a: "A written report on security headers, search basics, speed hints, accessibility basics and broken links. Every finding is ranked by how much it matters and comes with the exact fix. You also get a walkthrough call to go through the report together.",
    },
    {
      q: "How long does an audit take?",
      a: "Typically {time}. That is the same estimate the [hire page](/hire#estimate) gives, and I confirm it once I have read your brief.",
    },
    {
      q: "Can I try the checks for free first?",
      a: "Yes. The [free website health check](/tools/site-check) runs all 35 checks on one address in about ten seconds and stores nothing. The audit is for when you want a person to go through your site and rank what the tool finds.",
    },
    {
      q: "Do you fix the problems too?",
      a: "Not as part of the audit. Making the fixes is quoted separately, and offered as a follow-on piece of work if you want it.",
    },
    {
      q: "Is this a penetration test or an accessibility certificate?",
      a: "No. Penetration testing and a legal accessibility certificate are not included. The audit looks at what the free tool looks at: headers, search basics, speed hints, accessibility basics and links.",
    },
  ],
  see: [
    { label: "Guides to every check of the website health check", href: "/guides" },
    { label: "The free website health check", href: "/tools/site-check" },
    { label: "Zong Health Scanner, a case study of a scanner I built", href: "/projects/zong-health-scanner" },
  ],
};

export default page;
