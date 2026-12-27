# Zaka Ullah Waheed — Portfolio

A 3D, scroll-driven developer portfolio built with Next.js, React and three.js, with free tools, a browser racing game and an Urdu version of the key pages.

**Live:** https://zakaullahwaheed.com

<p align="center">
  <img src="docs/screenshots/home.jpg" alt="Home: a 3D avatar that follows the cursor" width="49%">
  <img src="docs/screenshots/about.jpg" alt="About: the scroll story, Toolkit chapter" width="49%">
  <img src="docs/screenshots/projects.jpg" alt="Projects: one pinned chapter per project" width="49%">
  <img src="docs/screenshots/contact.jpg" alt="Contact: a working Nokia 3310" width="49%">
</p>

## What's in it

### The portfolio

- **3D home.** A rigged avatar (React Three Fiber) that follows the cursor, blinks, breathes and reacts when you click it. On a first visit, five labelled cursors (Next.js, React, TypeScript, Three.js, CSS) build the page and sketch the head in ink before the real one appears. Visitors without WebGL, or who prefer reduced motion, get a still photo and the finished page at once.
- **Scroll-story About and Projects pages.** Pinned chapters driven by one progress value each, with eased motion that feels the same on 60 Hz and 120 Hz screens. `/projects` is one pinned reel.
- **3D About.** Where the device can run it well, `/about` gets a 3D world behind its words, drawn as ink on paper: a pin-art portrait that dives into its own iris, a machine of real gears, a flight down a tunnel of rings, a roller coaster through five years and a gallery of five little worlds. It stays off for reduced motion, software rendering and slow devices, and a **Plain version** button always gives the plain page back. Notes: `docs/ABOUT3D.md`.
- **Case studies.** One statically generated page per featured project, all from a single data file (`lib/projects.ts`). Each can check its own live site and repository while the visitor watches.
- **All repos in 3D.** A carousel of every public GitHub repo at `/projects/all`. The list comes from a cached server route (`/api/repos`) and falls back to a saved copy, then to the featured projects, so the page is never empty when GitHub is rate-limited.
- **The short version.** `/tldr` fits who I am, three projects and how to work with me on one screen.
- **Resume.** `/resume` prints to two A4 pages (the page break falls between items), and the PDF is downloadable. The PDF is a print of the page: after a change to `lib/resume.ts`, print it again and replace `public/Zaka-Ullah-Waheed-Resume.pdf` (how, and the numbers that go stale: `docs/RESUME.md`).
- **Certificates and internships.** `/certificates` lists real certificates, internship letters and recognition from one data file (`lib/certificates.ts`), each with its issuer, its date and a link to the document or to the issuer's own verification page.

### Work with me

- **Services.** `/services`: five fixed-scope offers, each with what you get, what is not included and a typical timeline.
- **Hire.** `/hire`: paste a job description to check the fit, find a call time in your time zone, or get a rough project estimate.
- **Contact.** A working Nokia 3310 at `/contact` (it even has Snake), and a project-brief form at `/contact-me` that emails through Resend. If sending is not possible it opens the visitor's mail app with the brief ready to send. A `/whatsapp` link redirects on the server, so the number never appears in the page or this repository.

### Tools and play

- **Tools hub.** `/tools` lists everything a visitor can use on the site: one card for every page, so nothing is left without a link (`scripts/check-seo-pages.mjs` fails if a page has no card and is not on its short list of exceptions).
- **Tesseract (prototype).** `/labs/tesseract`: the projects as the eight cells of a four-dimensional cube you can turn with a drag, with the five-cursor intro and sound. Linked from the hub and the Projects page, kept out of search and the sitemap while it is a prototype; shows a plain list where WebGL is not available. Notes: `docs/TESSERACT.md`.
- **Perfume boutique (demo).** `/labs/boutique`: a walkable luxury perfume shop in 3D. The shop was modelled and lit in Blender (from Python, no downloaded models), the light is baked, and it is drawn live in the browser with three.js. Pick up ten invented fragrances, turn them in the light, read their notes, fill a bag, and "check out" through a clearly labelled demo (no payment, no form, nothing sent). Has sound, a fragrance finder, touch controls and a plain text version. A fictional brand; kept out of search and the sitemap. Notes (including the trademark caution about the name, and why Unreal Engine was not used): `docs/BOUTIQUE.md`.
- **Website health check.** `/tools/site-check`: paste an address and get a score and a fix for 36 checks of security headers, SEO, performance, accessibility and broken links. It runs [sitepulse](https://github.com/zaka337/sitepulse), my open-source scanner (also on npm), with protection against being pointed at private networks.
- **llmcheck.** `/tools/llmcheck` explains [llmcheck](https://github.com/zaka337/llmcheck), my open-source test runner for AI features.
- **MINI MAYHEM.** `/mini-mayhem`: a 3D racing game in the browser. Four tiny cars with giant cartoon heads, three laps; you can race with your own face.
- **Satti Racer.** `/labs/racer`: a 3D race on the real street map of Islamabad (OpenStreetMap), with a mountain valley as a second map; keyboard, touch or gamepad. A static three.js build with its own project (`docs/RACER.md`).
- **QA challenge.** `/qa-challenge`: six bugs hidden in a made-up checkout. Find them, then see the Playwright check that would catch each one.
- **Get drawn.** The five cursors draw the visitor's portrait in ink and hand back a card to save. Everything runs in the browser; the camera turns off as soon as the picture is taken and nothing is uploaded.

### Everywhere

- **Urdu.** `/ur/tldr` and `/ur/hire` are full right-to-left Urdu versions, linked to their English pages for search engines (`hreflang`).
- **Search.** Ctrl+K opens a search over every page and feature.
- **Works offline.** The site can be installed as an app and keeps working without a connection (a service worker generated after each build).
- **Light and dark themes.** Light by default; dark is opt-in through the toggle and remembered per device.
- **Hidden extras.** There are a few things to find. They are left for visitors to discover.
- **The details.** Branded 404 and error pages, sitemap, robots, `llms.txt`, JSON-LD, Open Graph image, per-page metadata, a strict content security policy, a privacy page, and cookie-free analytics (Vercel Web Analytics).

## Tech

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · three.js, React Three Fiber and drei · MediaPipe face tracking (self-hosted) · Web Audio for synthesised sound (no audio files) · hand-written CSS on design tokens (no UI framework) · Resend for email · deployed on Vercel.

## Getting started

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/zaka337/zaka-portfolio.git
cd zaka-portfolio
npm install
npm run dev        # http://localhost:3000
```

`npm install` works without flags because `.npmrc` sets `legacy-peer-deps`.

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server (first copies the MediaPipe files into `public/mediapipe`) |
| `npm run build` | Production build (copies MediaPipe first, then writes the offline service worker `public/sw.js`) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (`eslint.config.mjs`; Next.js 16 no longer has `next lint`, and `next build` does not lint) |
| `npm run bake:env` | Re-bake the avatar's lighting map (see below) |

Other scripts in `scripts/`, run by hand when needed:

| Script | What it does |
| --- | --- |
| `node scripts/sync-sitepulse.mjs` | Copies the sitepulse scanner from `../sitepulse` into `lib/sitepulse` (`--check` only reports if it is out of date) |
| `node scripts/bake-face-lines.mjs` | Regenerates the ink sketch of the head (`components/homebuild/faceLines.ts`) from `public/face-still.webp` |

### Environment variables

Copy `.env.example` to `.env.local`. Everything is optional; the site runs without any of them.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Delivers the contact form by email. Without it the form falls back to the visitor's mail app. |
| `CONTACT_TO` | Where messages go (defaults to zakas2379@gmail.com). |
| `CONTACT_FROM` | Sender address. The default only delivers to the Resend account owner; use a verified domain otherwise. |
| `WHATSAPP_NUMBER` | Your WhatsApp number (digits with country code, e.g. `923001234567`). The "WhatsApp" links go to `/whatsapp`, a server redirect, so the number is never on the page or in this repository. Without it they fall back to the contact form. |
| `GITHUB_TOKEN` | Raises GitHub's API limit from 60 to 5,000 requests per hour for `/api/repos`. A token with no scopes is enough. |
| `NEXT_PUBLIC_SITE_URL` | Overrides the site URL used for canonical links, the sitemap and Open Graph tags. |
| `NEXT_PUBLIC_ADS_CLIENT`, `NEXT_PUBLIC_ADS_SLOT` | Turn on the one ad space in MINI MAYHEM. Off unless both are set; see [docs/ADS.md](docs/ADS.md). |
| `NEXT_PUBLIC_SUPPORT_URL` | An https tip page; the game's results screen then shows a "Support it" link. |
| `PWA_DISABLE` | Set to `1` at build time to ship a service worker that removes itself (the offline app's off switch). |

## Project structure

```
app/                  Routes: home, about, projects (featured, all, [slug]), tldr, resume, certificates, services, hire,
                      tools (hub, site-check, llmcheck), labs/tesseract, labs/boutique, mini-mayhem, qa-challenge, contact, contact-me,
                      privacy, offline, ur/ (Urdu pages), whatsapp, api/ (contact, repos, site-check, proof,
                      region), 404, error pages, sitemap, robots, manifest, ads.txt
components/           AvatarScene (3D) and face/, homebuild/, portrait/, mayhem/ (the game), tools/,
                      services/, hire/, qa/, i18n/, NokiaPhone, CustomCursor, Palette (Ctrl+K), Guard, ...
lib/                  projects.ts (case studies), resume.ts, site.ts (links and URLs), services.ts, tools.ts,
                      ur.ts (Urdu dictionary), seo.ts, scrollStory.ts (scroll engine), sound.ts, sitepulse/
                      (generated copy of the scanner), ...
public/               Avatar.glb, face-still.webp, env/ (baked lighting), project screenshots, resume PDF,
                      llms.txt
scripts/              bake-env, bake-face-lines, copy-mediapipe, make-sw, sync-sitepulse, pack-boutique, check-boutique,
                      blender/boutique (the Blender side of the perfume shop)
docs/                 One file per feature (below), screenshots for this README
```

Content lives in a few files: projects in `lib/projects.ts`, the resume in `lib/resume.ts`, links and contact details in `lib/site.ts`, the offers in `lib/services.ts`, the tools hub in `lib/tools.ts`, testimonials in `lib/testimonials.ts`, certificates and internships in `lib/certificates.ts`.

## Feature notes

Each larger feature has a short note on how it works, how it was tested and how to remove it:

| Note | Covers |
| --- | --- |
| [HOME-BUILD.md](docs/HOME-BUILD.md) | The five-cursor build of the home page, and its sound |
| [ABOUT3D.md](docs/ABOUT3D.md) | The 3D About page: the one canvas, when it does not start, how to add a chapter's world |
| [PORTRAIT.md](docs/PORTRAIT.md) | "Get drawn", and its privacy rules |
| [SITECHECK.md](docs/SITECHECK.md) | The website health check and its safety rules |
| [LLMCHECK.md](docs/LLMCHECK.md) | The llmcheck page |
| [TOOLS.md](docs/TOOLS.md) | The tools hub, and the checklist for adding a tool |
| [SERVICES.md](docs/SERVICES.md) | The services page |
| [URDU.md](docs/URDU.md) | The Urdu pages and how to edit a translation |
| [TESTIMONIALS.md](docs/TESTIMONIALS.md) | How to add a real testimonial |
| [CERTIFICATES.md](docs/CERTIFICATES.md) | The certificates page: how to add an entry, and what is and is not published |
| [TESSERACT.md](docs/TESSERACT.md) | The 4D cube prototype: how it is built, where it is linked, why it stays out of search |
| [BOUTIQUE.md](docs/BOUTIQUE.md) | The walkable perfume boutique: the Blender pipeline, the engine, the demo rules, the checks, the limits, the name caution |
| [ADS.md](docs/ADS.md) | The game's ad space (off) and how to turn it on |

## Performance notes

The site is tuned to hold a steady frame rate, including on high-refresh screens.

- Scroll progress is written only on the elements that use it. CSS custom properties inherit, so writing one on a page-level ancestor re-styles every element on every frame.
- All easing is time-based, never per-frame, so animation speed does not change with the refresh rate.
- The avatar drops the meshes that are never visible, compiles its shaders in parallel, renders into a centred canvas rather than the full viewport, and adapts its pixel ratio to the device.
- The avatar's studio lighting map is pre-baked into `public/env/` so visitors do not compile an expensive shader on first load.
- Heavy extras load after the page, each inside an error guard, so one failing feature never takes the page down.

**After upgrading `three`:** run `npm run bake:env` and commit the new file in `public/env/`. The file name carries the three.js revision; if it does not match, the site still works but builds the map in the browser, which is slower on a first visit.

## Deploying

Import the repository into Vercel, add any environment variables above, and deploy. No other configuration is needed.

## Credits

The avatar was created with [Avaturn](https://avaturn.me).

## Contact

[zakas2379@gmail.com](mailto:zakas2379@gmail.com) · [LinkedIn](https://www.linkedin.com/in/zaka-ullah-waheed-80380832a) · [GitHub](https://github.com/zaka337) · [Instagram](https://www.instagram.com/notxzaka/)
