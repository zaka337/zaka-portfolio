import type { Guide } from "../types";

const guide: Guide = {
  slug: "https-redirect-hsts-and-mixed-content",
  title: "HTTPS, HTTP Redirect, HSTS and Mixed Content: How to Fix",
  description: "Five checks on keeping the connection safe: HTTPS, the HTTP redirect, HSTS, mixed content and post-quantum key exchange. The exact rules and the fix for each.",
  h1: "HTTPS, the HTTP redirect, HSTS, mixed content and post-quantum key exchange",
  lead: "Five checks look at whether the connection to your site is safe. The page must be served over HTTPS (worth 10 points, the most of any check), http:// should redirect to it, the Strict-Transport-Security header should tell browsers to stay on HTTPS for at least 180 days, an HTTPS page must not load scripts, styles or frames over plain HTTP, and the server should pick the post-quantum key exchange that current browsers offer.",
  checks: ["sec-https", "sec-http-redirect", "sec-hsts", "sec-mixed-content", "sec-pq-kex"],
  glance: [
    "**HTTPS:** served over plain HTTP fails.",
    "**HTTP redirect:** `http://` must answer with a redirect (3xx) to an `https://` address. A page served as-is on HTTP fails. No answer, or a redirect that is not to HTTPS, is a warning.",
    "**HSTS:** no header fails. A `max-age` under 15,552,000 seconds (180 days) is a warning.",
    "**Mixed content:** a script, stylesheet, frame or form on plain HTTP fails. An image, audio or video on plain HTTP is a warning.",
    "**Post-quantum key exchange:** the server picking X25519MLKEM768 passes. TLS 1.3 with a classic key exchange, no TLS 1.3, or no answer to a browser-sized hello is a warning. It never fails.",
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
        ["Post-quantum key exchange (`sec-pq-kex`)", "The server picks X25519MLKEM768 in TLS 1.3", "TLS 1.3 with a classic key exchange, no TLS 1.3, or no usable answer to a browser-sized hello", "Never a failure: when the server cannot be asked, the check is skipped"],
      ],
    },
    { t: "p", x: "If the site is not on HTTPS, the redirect, HSTS, mixed-content and post-quantum checks are skipped, because there is nothing for them to compare with. The HTTPS check fails and the others do not count." },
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
    { t: "h2", x: "Post-quantum key exchange" },
    { t: "p", x: "When a browser opens a secure connection, it and the server first agree on a secret key. That agreement is most often done with an elliptic-curve method called X25519, and a large enough quantum computer could break it. Such a computer is not here yet, but someone can record encrypted traffic today and keep it until one exists, a \"harvest now, decrypt later\" attack. So the key agreement is the part that is being replaced first." },
    { t: "p", x: "The replacement browsers use is a hybrid called X25519MLKEM768. It runs X25519 and ML-KEM-768 together, which keeps the protection X25519 gives today and adds ML-KEM on top, a safer path if a weakness is ever found in ML-KEM. ML-KEM is the key-exchange method NIST published as the standard FIPS 203 in August 2024, and the hybrid is defined in RFC 10024. Chrome and Edge have offered it by default since version 131, Firefox since 132 on desktop, and Safari since 26." },
    { t: "p", x: "The check opens one TLS 1.3 connection to the server and sends the first message a browser sends, with X25519MLKEM768 listed first. It reads which key exchange the server picks in its first reply and then closes the connection. No handshake is completed, no page is requested, and nothing is stored. The check is worth 2 points, so a warning costs under one point of the 0 to 100 score." },
    { t: "p", x: "A server that picks X25519MLKEM768 passes. Three answers are a warning: TLS 1.3 with a classic key exchange, no TLS 1.3 at all (the hybrid needs it), and a server that answers a small hello but not a browser-sized one of about 2 KB, because the post-quantum key share makes the hello too big for one packet on an ordinary connection. The Go 1.24 release notes mention servers of that kind: ones that do not handle large records correctly. When the server cannot be asked at all (it does not answer, it is not a TLS server, the address is an IP number, or the port is not 443), the check is skipped and says why." },
    { t: "h3", x: "How to fix a warning" },
    {
      t: "ul",
      x: [
        "**A host or CDN handles the secure connection for you:** the fix is on their side, so look in their documentation or ask them. Cloudflare, for example, lists X25519MLKEM768 among the key agreements it has deployed. This site is on Vercel, and Chrome 158 negotiated X25519MLKEM768 with it when we measured on 4 December 2026.",
        "**You run the server:** the TLS library decides. OpenSSL 3.5 and newer prefer the hybrid groups in their default settings, and Go 1.24 and newer turn X25519MLKEM768 on by default (unless the program sets its own list of curves). A web server built on an older library needs updating first.",
        "**No TLS 1.3:** on nginx, `ssl_protocols TLSv1.2 TLSv1.3;` turns it on. It needs OpenSSL 1.1.1 or newer and is the default since nginx 1.23.4.",
        "**Answers a small hello but not a browser-sized one:** update the TLS software or the load balancer in front of the site, and ask whoever runs the network whether a firewall or traffic-inspection device cuts off large handshake packets.",
      ],
    },
    {
      t: "note",
      title: "What a pass does not mean",
      x: "A pass says this server, answering this kind of hello, picked the hybrid key exchange. It does not say the site is quantum safe. The check looks at the key exchange only, not at the signature in the certificate that proves who the server is: Cloudflare's list of browser support shows no browser verifying post-quantum signatures yet, and Chrome plans a different design for them, Merkle Tree Certificates. It also sees one server (a CDN has many), TLS over TCP and not HTTP/3, and the answer of the moment it was run: a host can change what it offers.",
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
    {
      q: "What is X25519MLKEM768?",
      a: "It is a hybrid key exchange for TLS 1.3. It combines X25519, the elliptic-curve method used today, with ML-KEM-768, a method built to resist quantum computers and standardised by NIST as FIPS 203. The browser and the server both run the two and mix the results, so a recording of the traffic cannot be read later unless both are broken. The check reports whether the server picks it when a browser offers it.",
    },
    {
      q: "Does a pass mean my site is quantum safe?",
      a: "No. It means this server, answering this kind of hello, chose the hybrid key exchange, so a recording of a connection made this way should not be readable later by a quantum computer that breaks X25519. The certificate's signature is not covered, the check sees one server and TLS over TCP only, and a host can change what it offers. Treat it as one good sign, not a certificate of safety.",
    },
    {
      q: "Is post-quantum the same as quantum encryption?",
      a: "No. Post-quantum cryptography is ordinary software: new mathematics, such as ML-KEM, that quantum computers are not known to break, running on the hardware you already have. Quantum key distribution is a different thing that uses the properties of quantum physics. The US National Security Agency lists as a limit that it needs special purpose equipment, so it cannot be implemented in software or as a service on a network, and it prefers quantum-resistant cryptography. A website check therefore looks at ML-KEM, not at anything quantum.",
    },
  ],
  sources: [
    { label: "MDN: the Strict-Transport-Security header", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security" },
    { label: "MDN: mixed content", href: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content" },
    { label: "Let's Encrypt: getting started", href: "https://letsencrypt.org/getting-started/" },
    { label: "NIST: FIPS 203, the ML-KEM standard", href: "https://csrc.nist.gov/pubs/fips/203/final" },
    { label: "IETF: RFC 10024, hybrid key agreement for TLS 1.3 (X25519MLKEM768)", href: "https://www.rfc-editor.org/rfc/rfc10024.html" },
    { label: "Cloudflare: post-quantum cryptography", href: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/" },
    { label: "Cloudflare: which browsers and libraries support it", href: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/" },
    { label: "OpenSSL 3.5 release notes", href: "https://openssl-library.org/news/openssl-3.5-notes/" },
    { label: "Go 1.24 release notes", href: "https://go.dev/doc/go1.24" },
    { label: "nginx: the ssl_protocols directive", href: "https://nginx.org/en/docs/http/ngx_http_ssl_module.html" },
    { label: "NSA: quantum key distribution and quantum cryptography", href: "https://www.nsa.gov/Cybersecurity/Quantum-Key-Distribution-QKD-and-Quantum-Cryptography-QC/" },
  ],
  see: [
    { label: "Website health audit: security headers ranked with the rest", href: "/services/website-health-audit" },
    { label: "A fast marketing website in Next.js, deployed to your own hosting account", href: "/services/nextjs-marketing-website" },
  ],
};

export default guide;
