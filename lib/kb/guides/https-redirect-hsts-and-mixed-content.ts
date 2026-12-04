import type { Guide } from "../types";

const guide: Guide = {
  slug: "https-redirect-hsts-and-mixed-content",
  title: "HTTPS, HTTP Redirect, HSTS and Mixed Content: How to Fix",
  description: "Four checks on keeping the connection safe: HTTPS, the redirect from HTTP, the HSTS header and mixed content. The exact rules and the fix for each.",
  h1: "HTTPS, the HTTP redirect, HSTS and mixed content",
  lead: "Four checks look at whether the connection to your site is safe. The page must be served over HTTPS (worth 10 points, the most of any check), http:// should redirect to it, the Strict-Transport-Security header should tell browsers to stay on HTTPS for at least 180 days, and an HTTPS page must not load scripts, styles or frames over plain HTTP.",
  checks: ["sec-https", "sec-http-redirect", "sec-hsts", "sec-mixed-content"],
  glance: [
    "**HTTPS:** served over plain HTTP fails.",
    "**HTTP redirect:** `http://` must answer with a redirect (3xx) to an `https://` address. A page served as-is on HTTP fails. No answer, or a redirect that is not to HTTPS, is a warning.",
    "**HSTS:** no header fails. A `max-age` under 15,552,000 seconds (180 days) is a warning.",
    "**Mixed content:** a script, stylesheet, frame or form on plain HTTP fails. An image, audio or video on plain HTTP is a warning.",
  ],
  blocks: [
    { t: "h2", x: "What each check looks at" },
    {
      t: "table",
      cap: "Connection checks in the website health check",
      head: ["Check", "Pass", "Warning", "Fail"],
      rows: [
        ["Served over HTTPS (`sec-https`)", "The page address is https", "Never a warning", "The page is served over plain HTTP"],
        ["HTTP redirects to HTTPS (`sec-http-redirect`)", "`http://` answers with a redirect to https", "No answer on port 80, or an answer that is not a redirect to https", "`http://` serves the page without redirecting"],
        ["Strict-Transport-Security (`sec-hsts`)", "`max-age` of 15,552,000 seconds or more", "A `max-age` below that, or none", "No header at all"],
        ["No mixed content (`sec-mixed-content`)", "Nothing loads over http", "An image, audio or video over http", "A script, stylesheet, iframe or form over http"],
      ],
    },
    { t: "p", x: "If the site is not on HTTPS, the redirect, HSTS and mixed-content checks are skipped, because there is nothing for them to compare with. The HTTPS check fails and the others do not count." },
    { t: "h2", x: "HTTPS and the redirect from HTTP" },
    { t: "p", x: "Without HTTPS, anyone on the same network can read or change what a visitor sees. Most hosts, including Vercel, Netlify and Cloudflare, give you a certificate for free and renew it for you. If you run your own server, Let's Encrypt does the same." },
    { t: "p", x: "Visitors and old links still use `http://`, so the plain address must send people to the secure one. Use a permanent redirect (301 or 308) from every `http://` address to the same page on `https://`. The checker asks `http://` on port 80 and passes any redirect (3xx) that leads to an https address." },
    { t: "p", x: "This site is hosted on Vercel, which handles both: HTTPS is on, and `http://zakaullahwaheed.com` answers with a 308 redirect to the secure address." },
    { t: "h2", x: "HSTS" },
    { t: "p", x: "HSTS is a header that tells a browser: for the next so many seconds, never use plain HTTP for this site, even if someone types it. After a visitor has loaded your site once, their browser upgrades any later `http://` request to `https://` by itself, so someone on the network cannot strip the secure connection away." },
    {
      t: "code",
      cap: "The header the checker suggests",
      x: `Strict-Transport-Security: max-age=31536000; includeSubDomains`,
    },
    { t: "p", x: "The checker passes any `max-age` of 15,552,000 (180 days) or more, and reports whether `includeSubDomains` is there. One year (31,536,000) is the usual value. This site's header, set by Vercel, is `max-age=63072000`, which is two years." },
    { t: "note", title: "Be careful with HSTS", x: "A browser remembers the rule for the whole max-age. If you turn it on and then break HTTPS on a subdomain, visitors cannot get around the error. Start with a short `max-age` while you test, and only add `includeSubDomains` when every subdomain is on HTTPS." },
    { t: "h2", x: "Mixed content" },
    { t: "p", x: "Mixed content is an HTTPS page that loads something over plain HTTP. Browsers block the risky kinds (scripts, stylesheets, frames) so the page breaks, and the checker fails it. Images and media are only warnings, because they are less dangerous, but browsers may upgrade, block or flag them too, so change them as well." },
    {
      t: "code",
      cap: "What is found, and what is fixed",
      x: `<script src="http://cdn.example.com/lib.js"></script>   <!-- fail: change to https:// -->
<img src="http://example.com/photo.jpg" alt="Team">      <!-- warning: change to https:// -->
<script src="//cdn.example.com/lib.js"></script>         <!-- fine: takes the page's own scheme -->`,
    },
    {
      t: "note",
      title: "What the checks cannot see",
      x: "Only the HTML the server sends is read. Something a script adds later, a stylesheet that pulls an image over http with `url(...)`, and an image set with `srcset` are not seen. A plain link to an http address is not mixed content and is not flagged. Run the browser's console on the page too: it lists everything it blocked.",
    },
  ],
  faq: [
    {
      q: "Is HTTPS a ranking factor?",
      a: "Google announced in 2014 that it uses HTTPS as a lightweight ranking signal. That is not why it is worth 10 points here. The weight is about safety: without it, anyone on the network can read or change the page.",
    },
    {
      q: "Do I need to redirect http to https if my host already does HTTPS?",
      a: "Yes, check it. A site can have a certificate and still answer on `http://` without redirecting. The check fails only when `http://` serves the page itself. No answer on port 80 at all is a warning.",
    },
    {
      q: "What max-age should I use for HSTS?",
      a: "The check passes 15,552,000 seconds (180 days) or more, and one year, 31,536,000, is the usual choice. Start lower while you are still testing, because browsers remember the rule for as long as the max-age says.",
    },
  ],
  sources: [
    { label: "MDN: the Strict-Transport-Security header", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security" },
    { label: "MDN: mixed content", href: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content" },
    { label: "Let's Encrypt: getting started", href: "https://letsencrypt.org/getting-started/" },
  ],
  see: [
    { label: "Website health audit: security headers ranked with the rest", href: "/services/website-health-audit" },
    { label: "A fast marketing website in Next.js, deployed to your own hosting account", href: "/services/nextjs-marketing-website" },
  ],
};

export default guide;
