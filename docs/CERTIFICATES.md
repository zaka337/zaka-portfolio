# Certificates and internships (/certificates)

One page that lists the real certificates, internship letters and recognition, newest first, each with who issued it, when, and a link to the document or to the issuer's own page. Built 2026-12-05 after the owner asked for "a certificates section, with the internship certificates", from the owner's LinkedIn and three PDFs they supplied. **Local commit first; nothing is public until the owner says "push".**

## How it fits together

| Piece | File |
|---|---|
| **The list** (the single source of truth) | `lib/certificates.ts` (`CREDENTIALS`, `GROUPS`) |
| The page (server rendered, structured data, no script of its own) | `app/certificates/page.tsx`, `components/certificates/certificates.css` (on top of `components/services/services.css`) |
| Short copies on the resume | `lib/resume.ts` (`certifications`: the Aspire Leaders Program and the Campus Ambassador role, same facts and same wording rules, shorter). They do not read this file: change both when an entry here changes. The resume PDF in `public/` must then be printed again (README, "Resume") |
| The two documents hosted on the site | `public/certificates/aspire-leaders-program-2026.pdf`, `public/certificates/pte-pakistan-campus-ambassador-2026.pdf` |
| Links to the page | the end of `/about`, a line under the sheet on `/resume` (screen only: hidden in print, where the sheet has its own print-only line with the address, `.rs-proof`), the Ctrl+K list (`lib/palette.ts`), the terminal (`open certificates`), the tools hub ("Look around" group, `lib/tools.ts`), `public/llms.txt`, `app/sitemap.ts` (dated by `scripts/page-dates.mjs`) |
| Mistyped addresses | `/certificate`, `/certification(s)`, `/certs`, `/certified`, `/credentials`, `/internship(s)` redirect to the page (`next.config.ts`) |
| The checks | `scripts/check-seo-pages.mjs` (the "/certificates" block) |

## What is on the page (and where each fact comes from)

| Entry | Document seen | Shown as |
|---|---|---|
| Aspire Leaders Program, Aspire Institute, December 2026, 40 hours | PDF supplied by the owner | PDF link, link to aspireleaders.org |
| Claude Code in Action, Anthropic, May 2026, ID `fk8hitvqkpni` | LinkedIn credential, verify page checked | verify link (`verify.skilljar.com`) |
| Freelancing, DigiSkills.pk, December 2025, ID `XXSXYCEMK` | LinkedIn credential and post | link to digiskills.pk/verify, LinkedIn post |
| Video Editing, Animation and Vlogging, DigiSkills.pk, December 2025 | image in a LinkedIn post (issue date 17/12/2025) | LinkedIn post. **No ID shown: it was too small to read** |
| Elements of AI, University of Helsinki and MinnaLearn, 17 July 2025, 2 ECTS | image in a LinkedIn post | LinkedIn post |
| Zong 5G (CM Pak Limited), intern, 1 July to 14 August 2026 | letter dated 27 August 2026, in a LinkedIn post | LinkedIn post, link to the scanner's case study |
| DevelopersHub Corporation, six-week virtual internship, 22 July to 5 September 2025 | certificate of achievement, in a LinkedIn post | LinkedIn post |
| Apexcify Technologys, virtual frontend internship, 15 August to 15 September 2025 | certificate of completion, in a LinkedIn post | LinkedIn post |
| Campus Ambassador, PTE Pakistan, appointed 30 November 2026, certificate 5 December 2026, ID `AMB26-XIQAAJ` | certificate PDF and appointment letter supplied by the owner | PDF link, link to ptepakistan.com |

Each entry's `source` field in `lib/certificates.ts` says the same thing in more detail. The LinkedIn post addresses are the owner's own public posts; their dates were checked by decoding the time inside each post's number.

## Rules that matter

- **Real documents only, exactly as issued.** Never round up, never reword a document into something bigger ("completed" is not "expert"; a voluntary role is not a job). An entry with no document yet is not added.
- **Aspire is not "a Harvard certificate".** The certificate itself does not mention Harvard, and Aspire's own FAQ says the program was founded at Harvard in 2017 and became an independent nonprofit in 2021. The page says exactly that. The check script fails if an entry says "by Harvard" or "Harvard certificate".
- **PTE Pakistan is a company, not Pearson.** It teaches for the Pearson Test of English and advises on study abroad. The page names PTE Pakistan as the issuer and does not say Pearson appointed anyone. The role is a voluntary student ambassador engagement (the appointment letter says so), and the page says "not a job".
- **Private documents stay out of the repository.** The PTE appointment letter holds PTE Pakistan's commission and cash-reward terms; it is not published, only its dates are used. A student ID printed on a certificate (Apexcify) and a code of unknown meaning (`DYC-1411` on the DevelopersHub certificate) are not published. The check script fails if an entry's visible text mentions commission, cash rewards, PKR amounts or a student ID.
- **Spelling follows the document.** The Apexcify certificate says "Apexcify Technologys"; LinkedIn, the About page and the resume say "Apexify". The page uses the certificate's spelling. The Ctrl+K entry searches for both.
- **No images on the page.** Certificates open as a PDF or on LinkedIn. This keeps the page as light as `/tools` and keeps the offline copy small (the service worker lists the page's images, and the hosted PDFs are not in its list).
- Nothing is advertised before it exists: a link must go to a real page or a real file (the check script tests that every link in `lib/certificates.ts` resolves).

## How to add or change an entry

1. Get the document (PDF or image) and read the issuer, title, dates and any ID **from the document**.
2. Add an object to `CREDENTIALS` in `lib/certificates.ts` (copy a neighbour). `kind` is `certificate`, `internship` or `recognition`. `sort` is the end or issue date (`YYYY-MM-DD`); the page sorts newest first inside each group. Put where the facts came from in `source`.
3. Link the best proof: the issuer's verification page first; else a PDF in `public/certificates/` (name it `issuer-title-year.pdf`); else the LinkedIn post that shows it (the check script requires the `feed/update/urn:li:activity:<number>/` form).
4. If you host a PDF, open it first: it must hold nothing private (no ID number you would not post, no pay terms, no phone number or address).
5. Update the one line about the page in `public/llms.txt` (it names the issuers).
6. `node scripts/page-dates.mjs`, then `node --experimental-strip-types scripts/check-seo-pages.mjs` (it must print "All checks passed."), then build and look at the page in light and dark mode and on a phone.

To remove one, delete its entry (and its PDF, if it has one). To hide a whole group, remove its entries; a group with no entries is not shown, but the check script then asks you to delete the group from `GROUPS` too.

## Not on the page yet (the owner can supply these)

- The original files of the five LinkedIn-sourced certificates, if the owner wants them hosted too (then add `/certificates/<name>.pdf` links).
- The DigiSkills Video Editing certificate ID, and the validation address printed on the Elements of AI certificate.
- Air University recognition (Fall 2025 #1 High Achiever, the Wall of Fame): the owner has described it on LinkedIn, but there is no document in hand, so it is not listed.
- The PTE certificate has a QR code that probably opens a verification page; its address was not read (the PDF has no clickable link). If the owner has it, add it as a link.

## Tests

`D:\Projects\Zaka_Promo\_tmp\certificates-ui.cjs <base> <shotsDir>` against a production build: the page (one h1, no skipped heading, canonical, Open Graph, the structured data parses and lists every entry), every link (internal pages resolve, both PDFs answer with `application/pdf`, outside links use `rel="noopener noreferrer"`), anchors (`#<id>` exists for every entry), axe in light and dark mode, the phone layout (no sideways scrolling, tap targets), Ctrl+K finds the page for thirteen searches ("certificate", "internship", "anthropic", "apexify", ...), the terminal's `open certificates`, the redirects, the sitemap and `llms.txt`, the About page's new button, and the resume page's new line (hidden in print; the printed resume is two A4 pages since 2026-12-06, when the Aspire and Campus Ambassador entries, sitepulse and llmcheck were added to it). The offline check starts a second copy of the server on port 3101, lets the service worker save the site, kills that server and opens the page (Playwright's own offline switch does not reach a service worker's page loads, and the in-app browser pane blocks service workers' network requests, so neither can be used for this). The older suites that touch the same places are `tools-hub-ui.cjs` (the hub has 8 cards in "Look around"), `seo-phase1.cjs` (49 sitemap addresses) and `phone-sweep.cjs` (now includes `/certificates`).
