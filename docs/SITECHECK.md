# Website health check (/tools/site-check)

A free tool: paste a web address, get a score and a fix for 36 checks of security headers, SEO, performance, accessibility and broken links. It runs the open-source **sitepulse** scanner (`D:\Projects\sitepulse`, published separately as an npm package, CLI and MCP server).

## How it fits together

| Piece | File |
|---|---|
| The scanner (copied, never edited here) | `lib/sitepulse/**` |
| The copy script | `scripts/sync-sitepulse.mjs` |
| The server route (POST) | `app/api/site-check/route.ts` |
| The page | `app/tools/site-check/{layout,page}.tsx`, `components/tools/SiteCheck.tsx`, `sitecheck.css` |
| Install/GitHub links switch | `lib/sitepulseLinks.ts` |

The browser cannot read another site's headers (CORS), so the page posts the address to `/api/site-check`, which runs the scan on the server and returns the report as JSON. The page only presents it. Nothing is stored; the only server-side memory is a counter per visitor for the rate limit.

## Changing the scanner

`lib/sitepulse/` is generated. Change the package, not the copy:

```bash
node scripts/sync-sitepulse.mjs            # copies ../sitepulse/src into lib/sitepulse (rewrites the import paths)
node scripts/sync-sitepulse.mjs --check    # exit 1 if lib/sitepulse is out of date
```

The checks, the score weights and, above all, the safety guard (`net/guard.ts`, `net/fetcher.ts`) therefore have one source of truth, and the page runs exactly what is published.

## Safety (read before touching the route)

A page that fetches whatever address a stranger types can be pointed at a private network. The defences are in the scanner and the route adds none of its own to weaken them:

- private, local and reserved addresses are refused, including disguised forms (`2130706433`, `0x7f000001`, `127.1`, IPv4-mapped IPv6, NAT64, 6to4) and names that *resolve* to private addresses (DNS rebinding: the name is resolved once, every address must be public, and the connection goes to exactly the address that was checked)
- every redirect is checked again; at most 5 are followed
- only `http` and `https`, only ports 80 and 443, no credentials in the URL
- response size is capped after decompression; every request and the whole scan have time limits; no cookies are sent
- the route never passes `allowPrivate` or `allowedPorts`. **Do not add them.** They exist for the command line, where the person at the keyboard is the one scanning their own machine.
- the post-quantum check (`sec-pq-kex`, `lib/sitepulse/net/pqprobe.ts`) is the one place the scanner opens a connection that is not an HTTP request: a raw TLS 1.3 connection to the final page's host. It goes through the same guarded lookup at every connection (every address must be public, and the socket connects to exactly an address that was checked), is never made to an IP address or to a port other than 443, sends one hello (a second, smaller one only when the first got no usable answer), reads at most 20 KB, has a 5-second limit for both attempts together, and hangs up after the server's first reply. It is only made when the check is wanted, so a scan limited to other categories makes no such connection. Nothing is stored.

On top of that the route is same-origin only, allows 8 scans per visitor per 10 minutes and 4 at once per server instance (best effort, like the contact form). Behind Vercel the first `x-forwarded-for` entry is the visitor.

How it was tested: `D:\Projects\Zaka_Promo\_tmp\sitecheck-api.mjs` (`BASE=http://localhost:3100 node sitecheck-api.mjs` against `npm run start -- --port 3100`) fires about 35 attack addresses at the route and checks the answers, plus malformed input, the origin rule, a real scan, the unreachable-site case, the rate limit and simultaneous scans.

How the post-quantum probe was tested (it lives in the sitepulse package, so its tests do too: `test/pqprobe.test.ts`, `test/scan-pq.test.ts`, and the `sec-pq-kex` cases in `test/checks.test.ts`): the hello it builds is parsed back by a second, independent reader (lengths, groups, the 1184-byte ML-KEM key with every number below 3329, the padding to a browser's size); fake servers on loopback answer in every way a real one might (hybrid, classic, HelloRetryRequest, TLS 1.2, alerts, hang-ups, resets, silence, a reply that never ends, something that is not TLS); a real OpenSSL stack (`node:tls`) must answer the hello with a normal TLS 1.3 ServerHello; and the guard is attacked (names that resolve to loopback, private, link-local or metadata addresses, IP addresses, other ports) while a listening "tripwire" server counts connections and must see none. Outside the test suite, `D:\Projects\Zaka_Promo\_tmp\live\pq-agree.cjs` compares the probe with what Chrome 158 itself negotiates, on 25 real hosts (it must agree on all; it did on 2026-12-05, including two hosts that do not offer the hybrid, github.com and wikipedia.org, and one without TLS 1.3, nginx.org). Re-bundle the probe (`esbuild src/net/pqprobe.ts --bundle --platform=node --format=esm`) before running it after a change, and start Chrome with `--disable-quic` or the comparison is muddied by HTTP/3.

## When the package is published

`lib/sitepulseLinks.ts` has two switches. `onGitHub` is **true** (the repository `zaka337/sitepulse` has been public since 2026-11-06): the page links to it and says plainly that the npm package is coming and that for now you run it from a clone. `published` is **true** since 2026-11-06 (`sitepulse@0.1.0` went to npm then; `0.2.0`, the release with the 36th check, followed on 2026-12-05 and is what `latest` points to; each was installed from the registry into an empty folder and its CLI, a scan, the MCP handshake and the library were run, all 27 steps of the release rehearsal passed for 0.2.0), so the page shows the two copyable commands (`npx sitepulse ...`, `claude mcp add ...`) plus links to GitHub and npm. If the package were ever pulled, set it back to false and the page falls back to the "source on GitHub" wording. The listing in the official MCP registry was done on 2026-12-05 (`io.github.zaka337/sitepulse`, version 0.2.0, status active; published with the official `mcp-publisher` after `login github`, which asks for a one-time code on github.com/login/device). Every new npm release needs `mcp-publisher publish` again, with the new version in both places of `server.json`.

Also worth doing then: add sitepulse to `lib/projects.ts` as a project (it is real, tested, and unusual on a portfolio), and link the repository from the resume.

## Limits worth knowing

- It reads the HTML the server sends and does not run JavaScript, so on a site that builds its page in the browser it sees an empty shell.
- Time to first byte is measured once, from the server this site runs on.
- The post-quantum check reads the first reply of one TLS connection, so it describes the one server that answered (a CDN has many), the key exchange only (not the certificate's signature), and TLS over TCP only (not HTTP/3). A pass does not mean "quantum safe", and nothing on the site may say so: the wording is "post-quantum hybrid key exchange (X25519MLKEM768)", dated where it is a measurement.
- Rate limits are per server instance, not global.
- Not translated: the page is English only (the Urdu pages are `/ur/tldr` and `/ur/hire`).
