import type { Guide } from "../types";

const guide: Guide = {
  slug: "content-security-policy-unsafe-inline-and-nonces",
  title: "Content-Security-Policy: unsafe-inline, Nonces and Hashes",
  description: "What the website health check calls a weak Content-Security-Policy, why unsafe-inline is flagged, and the Next.js trade-off between nonces and static pages.",
  h1: "Content-Security-Policy: unsafe-inline, nonces and hashes",
  lead: "A Content-Security-Policy is the strongest header against injected scripts, and it is the hardest one to get right. The checker passes a policy only when it restricts scripts: no 'unsafe-eval', no 'unsafe-inline' without a nonce or a hash, and no * as a script source. No policy, a report-only policy or a weak one is a warning. It never fails, and it carries 5 of the 120 points.",
  checks: ["sec-csp"],
  glance: [
    "**No `Content-Security-Policy` header:** a warning. **Only `Content-Security-Policy-Report-Only`:** a warning, because it blocks nothing.",
    "**Weak:** `script-src` (or `default-src`, when there is no `script-src`) allows `'unsafe-eval'`, or `'unsafe-inline'` with no nonce or hash, or `*`, or the policy has neither directive. A warning that names what it found.",
    "**Fine for the checker:** nonces, hashes, `'strict-dynamic'`, `'wasm-unsafe-eval'` and `'self'`.",
    "**This site's own policy gets the warning.** The reason, and why it is a trade-off and not an oversight, is below.",
  ],
  blocks: [
    { t: "h2", x: "What the check looks at" },
    {
      t: "table",
      cap: "How the Content-Security-Policy check decides",
      head: ["What the page sends", "Result"],
      rows: [
        ["No CSP header at all", "Warning: no Content-Security-Policy header"],
        ["Only `Content-Security-Policy-Report-Only`", "Warning: it is only in report-only mode, so it blocks nothing yet"],
        ["A policy whose script sources include `'unsafe-eval'`", "Warning, naming `'unsafe-eval'`"],
        ["A policy that includes `'unsafe-inline'` and no `'nonce-...'` or `'sha...'` value", "Warning, naming `'unsafe-inline'` without nonces or hashes"],
        ["A policy that lets scripts load from `*`", "Warning, naming the wildcard"],
        ["A policy with no `script-src` and no `default-src`", "Warning: scripts are not restricted"],
        ["A policy with none of the problems above", "Pass: a Content-Security-Policy is set and restricts scripts"],
      ],
    },
    { t: "p", x: "The script rule looks at `script-src` and falls back to `default-src` only when there is no `script-src`. Each warning comes with advice for what it found, so a site that only has `'unsafe-inline'` is not told to remove `'unsafe-eval'`." },
    { t: "h2", x: "Why 'unsafe-inline' counts as weak" },
    { t: "p", x: "The point of a CSP is to stop a script that an attacker has managed to put into your page from running. If the policy allows every inline script, the attacker's script is an inline script too, and nothing stops it. A nonce is a random value that your server creates for each request and puts both in the header and on your own script tags. A hash is the fingerprint of a script's exact text. Either one lets your scripts run and keeps anyone else's out." },
    { t: "h2", x: "How to add a policy without breaking the site" },
    {
      t: "ol",
      x: [
        "**Start in report-only mode.** Send the policy as `Content-Security-Policy-Report-Only` and watch the browser console on each page: it names everything the policy would have blocked.",
        "**Begin with `default-src 'self'`** and add only what the site really loads: a font host, an analytics script, an embedded video.",
        "**Add the directives that cost nothing:** `object-src 'none'`, `base-uri 'self'` and `frame-ancestors 'self'`.",
        "**When the console is clean, send the same policy as `Content-Security-Policy`.** Until then the checker will say it blocks nothing yet.",
      ],
    },
    { t: "h2", x: "The Next.js trade-off: nonces or static pages" },
    { t: "p", x: "Next.js's own guide to CSP says that using nonces means every page must be rendered dynamically, on each request. A static page is built once, before any request exists, so there is nowhere to put a fresh nonce. The same guide lists what that costs: static optimisation and incremental static regeneration are switched off, pages cannot be cached by a CDN without extra work, and every request is rendered by the server. It also documents the other route, a policy \"without nonces\", which uses `'unsafe-inline'`." },
    { t: "p", x: "This site sends a policy without nonces. Its pages are static and served from a CDN, and the inline scripts that Next.js and the site's theme switch write into the page need `'unsafe-inline'` to run. This is the policy it sends on every page, shortened:" },
    {
      t: "code",
      cap: "From this site's response headers",
      x: `Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; ... object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'`,
    },
    { t: "p", x: "By the checker's rules that policy is weak, because `script-src` has `'unsafe-inline'` and no nonce or hash. So when this site is run through its own checker, the Content-Security-Policy check gives a warning. That warning is real, and it is a known trade-off, not an oversight. The rest of the policy still does real work: it stops scripts from other sites, blocks plug-ins, fixes the base address, limits where forms can post and says who may frame the page. What it cannot stop is an injected inline script." },
    {
      t: "note",
      title: "A warning you can choose to keep",
      x: "A score is a list of priorities, not a verdict. A static site with no user-written content gives an attacker far fewer ways to inject a script, and the price of nonces is paid in every page's speed. A site that shows other people's content, or handles money or private data, is the case where that price is worth paying.",
    },
    { t: "h2", x: "What the check cannot see" },
    {
      t: "ul",
      x: [
        "**It reads the script rule only.** A strong `script-src` with a weak `style-src` passes.",
        "**A scheme source such as `https:`** in `script-src` passes, though it lets scripts load from any HTTPS site.",
        "**It does not test the policy in a browser.** A policy that passes the check can still block something your site needs, which is why the console is the real test.",
      ],
    },
  ],
  faq: [
    {
      q: "Why does the checker flag 'unsafe-inline'?",
      a: "Because a policy that allows every inline script cannot tell your scripts from an attacker's. Nonces and hashes let only your own inline scripts run. The checker flags `'unsafe-inline'` only when the policy has no nonce or hash at all.",
    },
    {
      q: "Should I send the policy as report-only first?",
      a: "Yes. It logs what would be blocked and blocks nothing, so you can fix the policy on a live site without breaking it. The checker gives a warning for a report-only policy because it protects nothing yet, so move it to the enforced header when the reports are clean.",
    },
    {
      q: "Is 'wasm-unsafe-eval' a problem?",
      a: "Not for this checker: it only flags `'unsafe-eval'`. `'wasm-unsafe-eval'` allows WebAssembly to compile without allowing JavaScript `eval`, and sites that load WebAssembly code need it. This site uses it for its 3D model decoder.",
    },
  ],
  sources: [
    { label: "MDN: Content Security Policy (CSP)", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP" },
    { label: "Next.js: Content Security Policy guide", href: "https://nextjs.org/docs/app/guides/content-security-policy" },
    { label: "MDN: the Content-Security-Policy-Report-Only header", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy-Report-Only" },
  ],
  see: [
    { label: "Website health audit: security headers ranked with the rest", href: "/services/website-health-audit" },
    { label: "Automated tests for your web app, including header checks on every push", href: "/services/playwright-test-automation" },
  ],
};

export default guide;
