# Mobile speed (2026-12-04)

The mobile Lighthouse scores of the inner pages were weak (53 to 66 on /hire, /about, /services, /tldr, /projects and the home page, against 93 to 100 for the other categories). This page says what was wrong, what was changed, and the rules that keep it fast. Nothing was removed: every hidden feature, the 3D head, the home build and the tools work as before.

## What was wrong (measured, not guessed)

1. **The 3D head was downloaded by every page.** `Avatar.glb` (1.1 MB) was preloaded at the highest priority in the root layout. Lighthouse's simulation counts every request that finished before the real first paint, so on a page whose real paint came a little late (about 1 s) the 1.1 MB file was already "done" and the simulated LCP jumped from 1.5 s to 6 to 8 s. Same page, same code: scores of 93 one run and 55 the next.
2. **A hint travelled with the prefetch.** Writing that preload inside a *server* component (a `<link rel="preload">` or `ReactDOM.preload`) puts it into the RSC payload as a `:HL[...]` hint, and every page prefetches the payload of `/` (there is a link home). So even after it was removed from the layout the head was downloaded again on /about, /projects and the others at about 0.5 s.
3. **The "ZAKA." loader stayed 4.2 s on every page except the home.** Only the home's 3D head (or the 4.2 s safety timer) ever dismissed it. A visitor arriving from Google on /about saw only the wordmark for 4.2 s. Lighthouse never noticed (it measured the loader as the finished page).
4. **Seventeen extras started at page load** (cursor, terminal, X-ray, voice, camera, lamp, tour, sound, receipt, bug hunt, paper plane, "Aa", Ctrl+K, doodle, portrait, page curtain, install/offline). None of them is needed to read a page.
5. **/projects drew its biggest text late.** The index rows came in one by one from 0.5 s, 70 ms apart, so the largest text only painted at about 1.8 s.

## What changed

| Change | File |
|---|---|
| The head is preloaded by the home page only, from a *client* component (it must not be a server component: see 2) | `components/HomeScreen.tsx` (removed from `app/layout.tsx`) |
| Other pages fetch the head once the page is idle (low priority; not on Save-Data or 2g; not in a hidden tab), so a later click on Home finds it | `app/ClientProviders.tsx` (`warm`) |
| The loader is a CSS-only moment of about 1 s on every page but the home (`html.zk-inner`, set by the head script) | `app/layout.tsx`, `app/globals.css`, `components/LoaderCleanup.tsx` |
| The extras are not downloaded or started while the page loads. They come on the first key, click, tap or mouse move, or after the page has settled (2.5 s on a phone, 0.3 s with a mouse), a few at a time | `app/ClientProviders.tsx`, `lib/extrasGate.ts` |
| Keys pressed, events sent and the install offer that happen before the extras are there are kept and handed over, so `` ` ``, `/`, Ctrl+K, Shift+X/V/C and holding D work from the first moment | `lib/extrasGate.ts` (inline head script), `components/PwaProvider.tsx` |
| /projects index rows start at 0.25 s and 35 ms apart (was 0.5 s and 70 ms) | `app/projects/(featured)/page.tsx` |

## How the extras gate works

- `lib/extrasGate.ts` exports a tiny ES5 script (`EXTRAS_SCRIPT`) that `app/layout.tsx` writes inline in `<head>`. It creates `window.__zkx`, listens (capture, passive) for keys, pointer and click, and **only records**: it never stops or changes an event.
- `app/ClientProviders.tsx` (`Extras`) opens the gate on the first `keydown`, a non-touch `pointerdown`, a mouse `pointermove`, any `click`, a recorded custom event, or after `load` plus the settle time and an idle moment. Touch scrolling does not open it.
- It then asks for the code of the 18 extras and puts them on the page one by one (`flushSync` per extra), and it measures its own work: when a task has used about `SLICE_MS` (6 ms) it hands the thread back on a message channel (no timer delay), so no task of ours is long and the browser can paint and answer a tap in between. **Only after the last one is in** it calls `window.__zkx.flush()`. The recorded keys and events are replayed in order, so every extra hears them.
- Each extra still sits in its own `Guard` (one that cannot load only loses itself).
- Keys typed into a form field (input, textarea, select, contenteditable) are **not** recorded, except Ctrl/Cmd+K: every extra ignores them anyway, and a replayed key would reach the field's own handlers a second time.
- Known edge, left as it is: in the few tenths of a second while the extras are being put on the page, a feature key (or a custom event) can be heard twice by the extras that are already there (once live, once in the replay), so a toggle may flip back. Pressing it again fixes it. Before this change such a key was lost altogether.
- If the head script is missing or fails, `window.__zkx` is undefined and the extras start at once, as they did before.

### Rules

- **A new extra**: add one line to `EXTRAS` in `app/ClientProviders.tsx`. Nothing else.
- **A new keyboard shortcut** for an extra: add its key to `feat()` in `lib/extrasGate.ts`, otherwise a press before the extras are there is not remembered.
- **A new custom event** that an extra must hear even when it is sent very early: add its name to the list in `lib/extrasGate.ts`.
- **Never put a preload (or `ReactDOM.preload`) for a big file in a server component or in the layout.** It becomes a hint in every prefetch of that page. Put it in a client component of the page that needs it.
- Do not make the home or any page depend on an extra being there.

## Measuring (what the numbers mean)

- Lighthouse 12 (`npx lighthouse@12`), mobile, simulated slow 4G and 4x CPU, performance only, a fresh Chrome profile for every run, runs interleaved between the two builds so the load of the machine hits both alike. Never judge from one run: the same page moves by 5 to 15 points between runs, and a busy machine (another build or test running) moves it much more. Use five runs or more and the median.
- Compare a production build served through an HTTP/2 + brotli stand-in for the CDN (the plain `next start` is HTTP/1.1 with gzip on a loopback, which the real site is not). The stand-in caches every response, so **restart it after every rebuild**.
- The home page plays the "build" intro under Lighthouse (its user agent has no "Lighthouse" token and it does not count as a bot), so its Speed Index is high by design. Do not "fix" that by detecting speed tests.
- Total Blocking Time counts every main-thread task longer than 12.5 ms of real time (it is multiplied by 4 and 50 ms are free). Cut long work into pieces (message-channel yields), do not just move it later.

## What this could not show

- No real phone and no real Safari were tested: only Chrome with a 4x slowdown. A real phone has a different GPU and a slower main thread.
- The 3D head's first frame is one long task (about 150 ms here, one synchronous `getProgramInfoLog` of about 110 to 150 ms inside it, when the graphics driver finishes linking). That is the driver, not our code, and it is the biggest part of the home page's blocking time. It was left alone.
- Scores of the live site cannot be re-measured until the change is deployed.
