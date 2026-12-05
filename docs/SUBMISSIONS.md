# Website award and gallery submissions

Goal (owner, 2026-12-05): get the portfolio listed on the well-known website award and gallery sites, so other designers and developers see it as an example.

Everything below was read from the sites' own pages on **2026-12-05** (fees and rules change: re-read the page before paying). Nothing has been submitted yet. Status table at the bottom.

## What each place asks (verified from its own page)

| Place | Cost | How | Review | Notes |
|---|---|---|---|---|
| [mesh3d.gallery](https://mesh3d.gallery/submit) | free | one form: URL, optional note, "I made this", CAPTCHA | not stated | Three.js / WebGL sites only: our best fit. "Not all entries make it". |
| [Three.js forum, Showcase](https://discourse.threejs.org/c/showcase/7) | free | a post in the Showcase category (a forum account is needed to post; not checked) | a moderator approves it | Posts "will be considered for the three.js homepage" (updated a couple of times a year). |
| [Land-book](https://land-book.com/submission-guidelines) | free | "Submit" on the site (account; tick "I'm the author") | a few days to one month; silence after a month = not featured | Criteria: design trends, aesthetics, usability and accessibility, content. |
| [Minimal Gallery](https://minimal.gallery/submit/) | free ("we don't accept paid website submissions") | "Submission" form, Website tab | 1-2 weeks; "most submissions are not accepted" | Curated since 2013, goes to its social channels and weekly newsletter. |
| [CSS Design Awards](https://www.cssdesignawards.com/submit) | **$50 per site** | Solo / Studio / Agency option, then the form | not stated | 8 awards: Special Kudos, UI, UX, Innovation, Website of the Day / Month / Year, Designer of the Year. |
| [Awwwards](https://www.awwwards.com/submit) | **$65 per site** (Pro plan $165 / year includes one free submission and 30% off others) | account, STANDARD option, form, checkout | up to a week to be approved, then 5 days of jury voting | Score = Design 40 + Usability 30 + Creativity 20 + Content 10. Honorable Mention needs jury AND user score of 6.5 or more. The jury score is shown only to Site of the Day winners. **No refunds** on submissions. Main image 1600x1200, videos recommended. No pre-made templates (ours is custom). |
| [FWA](https://thefwa.com/submit) | **GBP 99 per submission** (card, no account) | form: name, category, description (300 characters), URL, up to 5 credits, 3 images 4:3, optional demo video, email | not stated | Experimental and interactive work, jury of 500+ professionals. |

Not usable right now: **Httpster** ("Submissions are currently closed"), **Recent** (the old Godly: no submit page found), **Siteinspire** (no submit link found), **Lapa Ninja** (landing pages, submit address gives 404).

## Rules that apply to us

- I never type card details, passwords or CAPTCHAs. The owner pays and solves CAPTCHAs himself.
- Public posts and form submissions follow the "ask before posting" rule: exact text shown in chat first, then a clear yes.
- Awwwards submissions are not refundable and a paid entry can end with no visible result. Pay only after the site's weakest spot is fixed (below).
- Credits must be true. The site was built with Claude Code as the pair programmer. No official AI rule was found at Awwwards or CSS Design Awards (their full terms were not read), other awards do ask for AI disclosure. Wording to use: "Designed and developed by Zaka Ullah Waheed, built with Claude Code." Do not write "built entirely by hand".
- Weakest spot for the Usability score (30% at Awwwards): mobile speed of the home page (Lighthouse mobile 53-93 on inner pages, home 42-75 depending on the run, see [PERF-MOBILE.md](PERF-MOBILE.md)) and the first-visit intro (loader about 2.4 s, then about 6 s; the "Skip intro" button exists).

## Order

1. Free ones now: mesh3d.gallery, Three.js forum, Land-book, Minimal Gallery.
2. Fix the home page mobile speed.
3. Then, if the owner wants to pay: CSS Design Awards ($50, cheapest), then Awwwards ($65). FWA (GBP 99) last.

## Texts (draft, owner approves before anything is sent)

**Short, 273 characters (FWA description, mesh3d note):**

> Portfolio of a full-stack developer, built as a playable 3D world: a real-time 3D head that blinks, smiles and follows the cursor, a scroll-driven 3D About page, a 4D tesseract lab for projects and dozens of hidden features. Next.js, React Three Fiber, custom GLSL shaders.

**Medium (Land-book, Minimal Gallery, forum post opening):**

> The portfolio of Zaka Ullah Waheed, a full-stack developer based in Islamabad. Instead of a page of links it is a small ink-on-paper world: a real-time 3D head that blinks, smiles and follows the cursor; an About page where every chapter is its own 3D scene; a projects reel; a lab that shows the projects as the cells of a 4D cube; and a terminal, search and other hidden features to discover. It has a plain version for visitors who want one, installs as an offline app, and is built with Next.js, React Three Fiber and custom GLSL shaders. Designed and developed by Zaka Ullah Waheed, built with Claude Code.

**Stack (true, from package.json):** Next.js 16, React 19, TypeScript, three 0.185, @react-three/fiber 9, drei 10, MediaPipe tasks-vision (camera features), Tailwind 4, Vercel. Sound is synthesised with Web Audio.

**Public contact email on the site:** the one in `app/contact-me/page.tsx` (use that on forms, not a private address).

## Assets (outside the repo)

- Demo video: `D:\Projects\Zaka_Promo\out\zaka-promo-30s-16x9.mp4` (1920x1080, 30 s, 60 MB). Predates the 3D About page and the tesseract lab.
- Home screenshots of the live site (made 2026-12-05, for Land-book): `D:\Projects\Zaka_Promo\submissions\home-desktop-1920x1080.png` and `home-phone-390x844-at3x.png`. Recipe: real-GPU Chrome, wait for `zk-ready` plus 18 s, set `sessionStorage["zk-awake"]="1"` so the face is awake at night (`lib/sleep.ts`). Do NOT fake the clock with a replaced `Date` (the old poster script does): `zk-ready` then never fires.
- Stills 1600x1200 (4:3) are not made yet (needed for FWA, Awwwards, CSS Design Awards and the forum post). Capture from the live site with the real-GPU Chrome args, see ABOUT3D.md for the kit.
- Link preview card: every page still uses the root `/opengraph-image` ("ZAKA.").

## Status

| Place | Status |
|---|---|
| mesh3d.gallery | **SUBMITTED by the owner from his own Chrome, 2026-12-05** (his word; the in-app browser could not do it: its Cloudflare CAPTCHA never passes there, Turnstile error 600010). Not verifiable from here: the form has no public record, and a search in the gallery the same day found nothing (normal, entries are reviewed first). |
| Three.js forum | **POSTED 2026-12-05** in Showcase (tag portfolio-website) as forum user `Zaka_Satti` (account the owner logged into himself); the forum said "Post Needs Approval": a moderator must approve it before it shows ("You have 1 post pending"). The post text is the "Medium" text shortened with the technical facts (p95 17 ms on Intel Iris Xe, MediaPipe camera, built with Claude Code). |
| Land-book | **SUBMITTED 2026-12-05**: email confirmed (owner pasted the link), form `/websites/new` with the URL, category Portfolio, desktop and mobile screenshots (the owner picked the files himself, the in-app browser cannot). Land-book answered "Thanks for your submission! We're processing your website now" and the site shows on the profile `/zaka_satti_834304` (Work tab). Review takes a few days up to a month; they email only if it is featured, no mail within a month = not featured. |
| Minimal Gallery | **SUBMITTED 2026-12-05** (page said "Your submission was received"). They email only if it is published; review takes 1-2 weeks. |
| CSS Design Awards | not submitted (paid) |
| Awwwards | not submitted (paid) |
| FWA | not submitted (paid) |
