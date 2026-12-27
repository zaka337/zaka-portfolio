# Satti Racer (/labs/racer)

A 3D racing game: six cars on the real street map of Islamabad, or on a road round a mountain valley. It is a **finished static build**, not a route of this app: the source is a separate Vite + TypeScript + three.js project (`D:\Projects\Satti_Racer` on the owner's computer).

## Update it

In the game's project run `npm run live`. It type-checks, builds with the address `/labs/racer/` and replaces everything in `public/labs/racer`. Do not edit the files in that folder by hand. Then commit and push this repository.

## How it is wired

- `next.config.ts`: a rewrite serves `/labs/racer/index.html` at `/labs/racer`; mistyped addresses redirect to it; the game's code files are cached for a year; this one address also allows YouTube's player (the car radio), and nothing is loaded from YouTube until a song is tapped.
- `scripts/sw-template.js`: the service worker leaves the game alone, so a saved page can never ask for code files a later build replaced. The game does not work offline.
- Links: the round PLAY sticker on the home page (`components/PlayDoor.tsx`), a card on `/tools`, a card on `/projects`, Ctrl+K, and `racer` in the terminal. It is `noindex` and not in the sitemap, like the other labs. `scripts/check-seo-pages.mjs` guards the links and the `noindex`.

## Rules

- **Credits must stay on screen:** OpenStreetMap (ODbL) and the 3D model credits (four traffic models are CC BY 4.0), in the footer and on `credits.html`.
- **The name is Satti Racer.** Not the name of the film series, which is a trademark. All cars, shops and posters carry invented brands.
- **No song files in the repository.** The radio plays the visitor's own files, which stay in their browser, or YouTube's official player.
- Data files are gzipped (`.bin.gz`) and opened in the browser with DecompressionStream (Safari 16.4 or later).

## Camera (December 2026)

Four views, mouse and finger look, a Camera panel and real interiors. How it works is in the README of the satti-racer repository. The edition for game sites (`npm run portal` there) is not used on this site.
