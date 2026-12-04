/* Checks that the outside pages the guides cite still exist and still say what the guides say about them: each entry is an
   address and a few plain regular expressions for the statements a guide makes (a header name, a limit, a recommendation).
   Run it now and then, and after you add a source to a guide. A line marked CHECK means: open the page and read it again
   before you trust the guide. It only reads the web; it changes nothing.

     node scripts/verify-guide-sources.mjs

   Last run 2026-12-05: all 50 checks passed (every page answered 200 and said what the guides say; eight are for the post-quantum section of the HTTPS guide). Run 2026-12-04: 42 of 42; before that run, three addresses had moved (MDN viewport and mixed content, the old web.dev redirects
   article) and Google had removed its FAQ rich result page: the guides were changed to match. */

const UA = "Mozilla/5.0 (compatible; link-check)";
const cache = new Map();
async function text(url) {
  if (cache.has(url)) return cache.get(url);
  // Google serves its documentation in the language of the visitor's address unless told otherwise
  const asked = url.includes("developers.google.com") && !url.includes("hl=") ? url + (url.includes("?") ? "&" : "?") + "hl=en" : url;
  const res = await fetch(asked, { headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9" }, redirect: "follow", signal: AbortSignal.timeout(40000) });
  const html = await res.text();
  const t = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ");
  cache.set(url, { status: res.status, t });
  return cache.get(url);
}

const G = "https://developers.google.com/search/docs/";
const M = "https://developer.mozilla.org/en-US/docs/";
const tests = [
  [G + "appearance/title-link", [/no limit on how long a <?title>? element can be/i, /truncat/i, /automat/i, /(may|might|can) (use|choose|change|rewrite)|different|instead/i]],
  [G + "appearance/snippet", [/meta description/i, /gives users a more accurate description/i, /no limit on how long a meta description can be/i]],
  [G + "crawling-indexing/consolidate-duplicate-urls", [/rel="?canonical"?/i, /hint|signal/i]],
  [G + "crawling-indexing/robots/intro", [/it is not a mechanism for keeping a web page out of Google/i, /block indexing with noindex/i]],
  [G + "crawling-indexing/block-indexing", [/must not be blocked by a robots.txt file/i, /noindex/i]],
  [G + "crawling-indexing/301-redirects", [/permanent/i, /temporary/i]],
  [G + "crawling-indexing/sitemaps/build-sitemap", [/50\s?MB|50,000/i]],
  [G + "appearance/structured-data/intro-structured-data", [/JSON-LD/i]],
  ["https://developers.google.com/search/updates", [/FAQ rich result feature is no longer shown in Google Search results/i]],
  [M + "Web/HTTP/Reference/Headers/Strict-Transport-Security", [/max-age/i, /includeSubDomains/i, /preload/i]],
  [M + "Web/HTTP/Reference/Headers/Referrer-Policy", [/strict-origin-when-cross-origin/i]],
  [M + "Web/HTTP/Reference/Headers/X-Content-Type-Options", [/nosniff/i]],
  [M + "Web/HTTP/Reference/Headers/Set-Cookie", [/\bSecure\b/, /HttpOnly/, /SameSite/]],
  [M + "Web/HTTP/Reference/Headers/Permissions-Policy", [/Permissions-Policy/i]],
  [M + "Web/Security/Defenses/Mixed_content", [/mixed content/i, /upgrade-insecure-requests|block/i]],
  [M + "Web/HTTP/Guides/Compression", [/gzip/i, /br\b|brotli/i]],
  [M + "Glossary/Time_to_first_byte", [/first byte/i]],
  [M + "Glossary/Idempotent", [/idempotent/i]],
  [M + "Web/HTML/Reference/Elements/meta/name/viewport", [/width=device-width/i, /user-scalable|maximum-scale/i]],
  [M + "Web/HTML/Reference/Elements/Heading_Elements", [/h1/i, /level/i]],
  [M + "Web/HTML/Reference/Elements/main", [/<main>/i]],
  [M + "Web/HTML/Reference/Elements/title", [/<title>/i]],
  [M + "Web/HTTP/Guides/CSP", [/unsafe-inline/i, /nonce/i]],
  ["https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html", [/200 percent/i]],
  ["https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html", [/text alternative/i]],
  ["https://www.w3.org/WAI/tutorials/forms/labels/", [/label/i]],
  ["https://www.w3.org/WAI/tutorials/forms/instructions/", [/placeholder text is not a replacement for labels/i]],
  ["https://www.w3.org/WAI/tutorials/images/", [/alt/i]],
  ["https://www.w3.org/WAI/tutorials/page-structure/headings/", [/heading/i]],
  ["https://nextjs.org/docs/app/guides/content-security-policy", [/nonce/i, /dynamic/i, /unsafe-inline/i]],
  ["https://nextjs.org/docs/app/api-reference/config/next-config-js/compress", [/gzip/i, /compress/i]],
  ["https://nextjs.org/docs/app/api-reference/config/next-config-js/headers", [/headers/i]],
  ["https://playwright.dev/docs/test-retries", [/flaky/i, /retr/i]],
  ["https://playwright.dev/docs/test-snapshots", [/toHaveScreenshot/i, /maxDiffPixelRatio|threshold/i]],
  ["https://playwright.dev/docs/api/class-locator", [/dblclick/i]],
  ["https://playwright.dev/docs/best-practices", [/web-first|auto-wait|wait/i]],
  ["https://playwright.dev/docs/api-testing", [/APIRequestContext|request/i]],
  ["https://letsencrypt.org/getting-started/", [/free|certificate/i]],
  // the post-quantum key exchange section of the HTTPS guide (sec-pq-kex)
  ["https://csrc.nist.gov/pubs/fips/203/final", [/Module-Lattice-Based Key-Encapsulation Mechanism Standard/i, /Date Published: August 13, 2024/i, /believed to be secure, even against adversaries who possess a quantum computer/i]],
  ["https://www.rfc-editor.org/rfc/rfc10024.html", [/Hybrid Key Agreement Mechanisms for TLS 1\.3/i, /X25519MLKEM768/, /Standards Track/i, /as long as at least one of the component algorithms remains secure/i]],
  ["https://developers.cloudflare.com/ssl/post-quantum-cryptography/", [/its security can be broken by quantum computers using Shor's algorithm/i, /harvesting today's encrypted communications/i, /X25519MLKEM768/, /safer path in case of an unexpected breakthrough that renders all variants of ML-KEM insecure/i]],
  ["https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/", [/Default in Chrome 131\+/, /Default in Edge 131\+/, /Default in Firefox 132\+/, /Default in Safari 26\+/, /Merkle Tree Certificates/i, /Signatures:\s*Not yet/i]],
  ["https://openssl-library.org/news/openssl-3.5-notes/", [/default TLS supported groups list has been changed to include and prefer hybrid PQC KEM groups/i, /default TLS keyshares have been changed to offer X25519MLKEM768/i]],
  ["https://go.dev/doc/go1.24", [/X25519MLKEM768 key exchange mechanism is now supported and is enabled by default when Config\.CurvePreferences is nil/i, /buggy TLS servers that do not handle large records correctly/i]],
  ["https://nginx.org/en/docs/http/ngx_http_ssl_module.html", [/Default:\s*ssl_protocols TLSv1\.2 TLSv1\.3/i, /TLSv1\.3 parameter \(1\.13\.0\) works only when OpenSSL 1\.1\.1 or higher is used/i, /TLSv1\.3 parameter is used by default since 1\.23\.4/i]],
  ["https://www.nsa.gov/Cybersecurity/Quantum-Key-Distribution-QKD-and-Quantum-Cryptography-QC/", [/Quantum key distribution requires special purpose equipment/i, /cannot be implemented in software or as a service on a network/i, /views quantum-resistant \(or post-quantum\) cryptography as a more cost effective and easily maintained solution/i]],
  ["https://en.wikipedia.org/wiki/Boundary-value_analysis", [/boundary/i]],
  ["https://en.wikipedia.org/wiki/Off-by-one_error", [/off-by-one|fencepost/i]],
  ["https://en.wikipedia.org/wiki/Regression_testing", [/regression/i]],
  ["https://developer.chrome.com/docs/lighthouse/performance/redirects", [/redirect/i]],
];

let bad = 0;
for (const [url, res] of tests) {
  try {
    const { status, t } = await text(url);
    const misses = res.filter((r) => !r.test(t)).map(String);
    if (status !== 200 || misses.length) { bad++; console.log(`CHECK  ${status}  ${url}\n        missing: ${misses.join("  ")}`); }
    else console.log(`ok     ${status}  ${url}`);
  } catch (e) {
    bad++;
    console.log(`ERROR  ${url}  ${e.message}`);
  }
}
console.log(`\n${tests.length - bad}/${tests.length} fine`);
