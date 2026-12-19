# The website solar system (/tools/site-solar)

The free website health check drawn as a live 3D solar system. A visitor types a public address, the scanner satellite "checks" it, and each planet shows one group of the real sitepulse checks. A storm on a planet is a warning or a failure in that group.

## What is real

- The result is a real scan. The page calls `POST /api/site-check` (the same route, safety limits and rate limit as `/tools/site-check`: public addresses only, ports 80/443, a per-visitor limit, a cap on scans at once, nothing stored). Nothing on the page is sample data.
- Sun = the website. Planets = the five categories, with the real counts: performance 4 (lava world), accessibility 6 (rocky), security 12 (seas + the ring that is the shield), SEO 13 (gas giant), links 1 (ice). 36 checks in all.
- Storm size comes from the report: any failure in a category puts it above 0.66 ("Problems found"), any warning above 0.25 ("Needs attention"), otherwise calm. `levelOf()` in `SiteSolar.tsx`.
- While a scan runs the satellite tours the planets; afterwards the camera flies to the worst planet (or back to the overview when all is calm). The panel shows that category's checks with the real message, fix and a link to the guide (`GUIDE_OF_CHECK`).
- Below the scene: the whole result as a plain list (36 items, copy as Markdown, link to the classic checker), a server-rendered explanation and the guide links. This is the accessible and indexable version; the 3D view is only another view of the same data.

## Files

`app/tools/site-solar/{layout,page}.tsx`, `components/solar/SiteSolar.tsx` (scene, scan, UI), `solarShaders.ts` (planets, sun, ring, moon: all GLSL, nothing downloaded), `commonShaders.ts` (noise, stars, nebula), `solar.css`.

## Rules

- Indexable (in the sitemap, `lib/pageDates.ts`, `public/llms.txt`), listed on the tools hub, Ctrl+K and the terminal (`solar`, `open solar`), and linked from `/tools/site-check`.
- A scan only starts when the visitor presses Scan. `?url=` fills the box but never scans (a link must not make the server fetch things).
- A plain mouse wheel scrolls the page; only a pinch or ctrl+wheel zooms the scene. On touch, vertical drags scroll the page.
- `?hud` shows the frame time and render scale. The page lowers or raises its own render resolution from the measured frame time; planets that are small on screen use fewer noise octaves. No fps promise: the refresh rate of the screen is the cap.
- AI explanations (`/api/site-explain`, button "Explain this in plain words (AI)" in a planet's panel): OFF until `OPENAI_API_KEY` is set in the server environment (Vercel); the button then appears by itself. The key never reaches the browser. The browser sends only check ids and statuses, the prompt is built on the server from the scanner's own titles, identical findings are answered from memory, 4 calls per visitor per hour, `AI_DAILY_CAP` paid calls per instance per day (default 100, 0 = off), short answers, model `OPENAI_MODEL` (default gpt-4o-mini). The owner should also set a monthly limit in the OpenAI dashboard. Tested with a fake key (validation, error path); a real answer has NOT been seen yet.
- Not built: a shareable poster image.
