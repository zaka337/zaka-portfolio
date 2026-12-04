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

- `lib/extrasGate.ts` exports a tiny ES5 script (`EXTRAS_SCRIPT`) that `app/layout.tsx` writes inline in `<head>`. It creates `window.__zkx`, listens (capture) for keys, pointer and click, and **records** what an extra would have heard. It changes nothing, with two exceptions (below): it stops the browser's own answer to Ctrl/Cmd+K (the address bar's search) and to `/` (Firefox's quick find), as the search extra does once it is there, and, once the first extra is on the page, it keeps the recorded keys and events away from the extras that are already there (they get them once, in the hand-over).
- `app/ClientProviders.tsx` (`Extras`) opens the gate on the first `keydown`, a non-touch `pointerdown`, a mouse `pointermove`, any `click`, a recorded custom event, or after `load` plus the settle time and an idle moment. Touch scrolling does not open it.
- It then asks for the code of the 18 extras and puts them on the page one by one (`flushSync` per extra), and it measures its own work: when a task has used about `SLICE_MS` (6 ms) it hands the thread back on a message channel (no timer delay), so no task of ours is long and the browser can paint and answer a tap in between. **Only after the last one is in** it calls `window.__zkx.flush()`. The recorded keys and events are replayed in order, so every extra hears them.
- Each extra still sits in its own `Guard` (one that cannot load only loses itself).
- Keys typed into a form field (input, textarea, select, contenteditable) are **not** recorded, except Ctrl/Cmd+K: every extra ignores them anyway, and a replayed key would reach the field's own handlers a second time.
- **Every kept key or event is heard exactly once by every extra.** Until the first extra is on the page nobody can hear it, so it simply goes on its way and is replayed later. From the moment the first extra is on the page (`ClientProviders` sets `window.__zkx.live`) a kept key or event is stopped (`stopImmediatePropagation`) before the extras already there can hear it, and is handed over once, to all of them, by `flush()`. Without this, a key pressed while the extras were still arriving was heard live by the ones already there and then again in the replay, and the terminal, the X-ray and the search opened and closed straight away. That was reproduced on the first version of the gate (slow network, 4x slower CPU, key pressed right after the extra had arrived: the terminal, the X-ray and the search each ended closed, 3 of 3) and is fixed (9 of 9 stay open, 3 runs per key): `double-toggle.cjs` in the lab kit. `gate-semantics.cjs` checks the rest: a key pressed while an extra is live is not heard by the page's own listeners until the hand-over and then exactly once; keys typed into a field are untouched.
- The gate tests keys the way each extra does (the key character for `` ` ``, `/`, K and D; the key code for X, V and C), so it does not keep (or stop) a key that no extra answers, for example Ctrl+Shift+K, which Firefox uses for its console. Keys auto-repeated by a held key are not kept (a held `` ` `` is one press), and nothing is kept while MINI MAYHEM is running (`data-mayhem`: its keys are the game's).
- If no further extra has arrived for `STALL_MS` (3 s) (a download that hangs), `ClientProviders` hands over to the extras that are there instead of keeping the key waiting for something that may never come (`stall-last.cjs`: with the last extra's file held back for 25 s, the terminal still opens once, 3.0 s after the last arrival, and a second press closes it live).
- If the head script is missing or fails, `window.__zkx` is undefined and the extras start at once, as they did before.

### Rules

- **A new extra**: add one line to `EXTRAS` in `app/ClientProviders.tsx`. Nothing else.
- **A new keyboard shortcut** for an extra: add its key to `feat()` in `lib/extrasGate.ts`, tested exactly as the extra tests it, otherwise a press before the extras are there is not remembered. Never add a key there that something other than an extra also answers: while the extras arrive the gate keeps that key away from everything.
- **A new custom event** that an extra must hear even when it is sent very early: add its name to the list in `lib/extrasGate.ts`.
- **Never put a preload (or `ReactDOM.preload`) for a big file in a server component or in the layout.** It becomes a hint in every prefetch of that page. Put it in a client component of the page that needs it.
- Do not make the home or any page depend on an extra being there.

## Results (lab, 2026-12-04)

Mobile Lighthouse 12.8 (slow 4G, 4x CPU), a production build of the old code ("before") and of this branch ("after"), both behind the same HTTP/2 stand-in, 10 runs per page and build (two rounds of 5), runs interleaved, median and (range):

| Page | Score before (median, range) | Score after (median, range) | TBT ms before > after | LCP s before > after | n |
|---|---|---|---|---|---|
| / | 66 (62-68) | 68 (63-70) | 2577 > 1956 | 1.8 > 1.8 | 10/10 |
| /about | 86 (82-92) | 93 (87-99) | 539 > 308 | 1.2 > 1.3 | 10/10 |
| /hire | 82 (76-86) | 88 (78-91) | 751 > 485 | 1.4 > 1.5 | 10/10 |
| /services | 84 (75-87) | 95 (80-99) | 659 > 276 | 1.2 > 1.3 | 10/10 |
| /tldr | 86 (80-91) | 91 (81-99) | 534 > 384 | 1.8 > 1.8 | 10/10 |
| /projects | 59 (48-64) | 86 (79-91) | 665 > 484 | 8.6 > 2.4 | 10/10 |
| /tools | 83 (80-92) | 93 (77-96) | 686 > 317 | 1.9 > 1.9 | 10/10 |
| /contact-me | 84 (77-87) | 95 (82-98) | 659 > 251 | 1.8 > 1.9 | 10/10 |

Load of the PC during these runs: Lighthouse benchmark index median 1239 (before) and 1218 (after); CPU busy before each run, median 67% and 76%.

The PC was not quiet (the Lighthouse benchmark index was about 1200 here against 1800 to 2300 on a quiet PC, and another project's video render overlapped the second half of the first round), so every score is lower than it would be on a quiet PC, for both builds. The fairest number is the **paired change**: the two builds are measured one right after the other in the same run, so the same load hits both.

| Page | Paired score change (median, range) | New build better in | First-load download before > after (KB) | Script KB before > after | JS run time ms before > after | Simulated time to interactive before > after (s) |
|---|---|---|---|---|---|---|
| / (home) | +1 (-3 to +4) | 7 of 10 | 1850 > 1853 | 534 > 536 | 4929 > 4605 | 11.6 > 10.9 |
| /about | +8 (-2 to +15) | 8 of 10 | 1416 > 190 | 231 > 146 | 1210 > 859 | 7.9 > 2.1 |
| /hire | +4.5 (+1 to +13) | 10 of 10 | 1452 > 225 | 262 > 177 | 1565 > 1305 | 8.2 > 2.4 |
| /services | +10.5 (-4 to +20) | 9 of 10 | 1427 > 201 | 238 > 153 | 1144 > 841 | 7.9 > 2.0 |
| /tldr | +3 (-4 to +14) | 9 of 10 | 1431 > 204 | 244 > 159 | 1290 > 1029 | 7.9 > 2.1 |
| /projects | +27.5 (+20 to +34) | 10 of 10 | 1518 > 296 | 261 > 176 | 1207 > 1034 | 8.6 > 2.4 |
| /tools | +5 (-3 to +14) | 9 of 10 | 1383 > 155 | 209 > 123 | 1031 > 604 | 7.9 > 1.9 |
| /contact-me | +11 (+5 to +16) | 10 of 10 | 1452 > 232 | 262 > 179 | 1225 > 1021 | 8.0 > 2.1 |

(The last four columns are medians of the second round only, 5 runs per page and build.)

- **The inner pages no longer download the 3D head on first load** (about 1.2 MB less): that is the whole drop of "first-load download", and it is what removed the 6 to 8 s simulated LCP of /projects (8.6 s > 2.4 s). The quiet warm-up fetch comes later, after the page is idle.
- **The home page score is about the same** (the paired change is +1, TBT is 600 ms lower). It is held down by the 3D head's first frame, React's start-up of the big scene and the "build" intro (its Speed Index is high by design). None of that was changed.
- The gain is smaller on /tldr (+3) and /tools (+5): they were already high and what is left is mostly each page's own React start-up.
- **A short re-check after the last change to the gate** (early keys heard exactly once; 3 runs each on /, /about and /projects, same stand-in, old and new back to back): paired change +2 (-1 to +4), +4 (+3 to +7) and +32 (+30 to +39). That is in line with the table above, as expected, because Lighthouse presses no keys. The PC was again not quiet (benchmark index 1215 to 1931), and with only 3 runs the table above (10 runs) is the number to quote.
- Every figure above is lab data on this PC. The old live scores (53 to 66 on the inner pages, Google's PageSpeed) could not be re-measured; in the lab the old code swings between the 50s and the 90s from run to run (the bad runs are those where the 3D head finished downloading before the page's first paint) and the new code mostly stays above 80, so a clear rise is expected after deploying, but that is not a promise of a number.

### Key to prompt (a desktop, lab)

Because a key now starts the load of the extras and is handed over when the last one is in, the time from pressing `` ` `` to the terminal prompt being on the screen (and having the cursor) was measured: Chrome on a desktop, no slow-down, behind the same HTTP/2 stand-in (40 ms, 40 Mbps), 5 runs each, median (range) in ms. "Cold" is a fresh profile (nothing cached), "warm" the second visit (files cached, service worker blocked). The key is pressed at the moment of the page's load event, a second later, or four seconds later (everything is in by then).

| Page | Key pressed | Old code, cold | Old code, warm | This branch, cold | This branch, warm |
|---|---|---|---|---|---|
| /about | at load | **key lost** (5 of 5) | **key lost** (5 of 5) | 220 (210-640) | 205 (186-213) |
| /about | load + 1 s | 14 (12-16) | 12 (12-13) | 14 (12-18) | 12 (10-18) |
| /about | load + 4 s | 13 (11-14) | 13 (12-35) | 12 (11-13) | 12 (11-16) |
| / (home) | at load | **key lost** (5 of 5) | **key lost** (5 of 5) | 392 (282-2798) | 268 (233-391) |
| / (home) | load + 1 s | 27 (24-35) | 26 (21-98) | 19 (17-22) | 22 (21-32) |
| / (home) | load + 4 s | 23 (15-33) | 14 (13-16) | 19 (14-25) | 15 (13-18) |

- The old code loses a key pressed in the first moments (its extras are not on the page until the page has been put together); this branch keeps it and opens the terminal about 0.2 s (inner page) to 0.4 s (home, which is busy with the 3D head) later. From a second after the load there is no difference.
- The one 2798 ms is not the page: it is the first visit after the lab server was restarted (the files then come from a cold server). Restarting it again and probing at once gave 3558 ms for the first visit and 461, 502 and 534 ms for the next three. In 28 other cold runs of the home page the time was 282 to 764 ms (median about 416 ms); the main thread was never blocked for long (the long tasks around the key total 120 to 360 ms, most of it the 3D head's own start).
- Pressing it while the extras are still arriving (the window of a slow first visit) is covered by `double-toggle.cjs` and `gate-semantics.cjs` (the key is heard once) and `stall-last.cjs` (a download that hangs).
- A slow laptop (CPU 4x slower, network 1.6 Mbps with 150 ms delay, key pressed at the load event, 3 runs, this branch only because the old code loses that key): /about 1816 ms cold (1487-1833) and 1488 ms warm; home 2270 ms cold (2230-2396) and 2211 ms warm. That is the time to download, start and put on the page 18 extras on a slow machine. Not added: a "hurry" mode that stops handing the thread back once a key is waiting. It would bring the prompt sooner on a slow machine at the price of one long task, and the desktop numbers do not call for it.
- Not measured: a real phone (there is no key there; the face long-press goes through the same hand-over).

## Measuring (what the numbers mean)

- Lighthouse 12 (`npx lighthouse@12`), mobile, simulated slow 4G and 4x CPU, performance only, a fresh Chrome profile for every run, runs interleaved between the two builds so the load of the machine hits both alike. Never judge from one run: the same page moves by 5 to 15 points between runs, and a busy machine (another build or test running) moves it much more. Use five runs or more and the median.
- Compare a production build served through an HTTP/2 + brotli stand-in for the CDN (the plain `next start` is HTTP/1.1 with gzip on a loopback, which the real site is not). The stand-in caches every response, so **restart it after every rebuild**.
- The home page plays the "build" intro under Lighthouse (its user agent has no "Lighthouse" token and it does not count as a bot), so its Speed Index is high by design. Do not "fix" that by detecting speed tests.
- Total Blocking Time counts every main-thread task longer than 12.5 ms of real time (it is multiplied by 4 and 50 ms are free). Cut long work into pieces (message-channel yields), do not just move it later.

## What this could not show

- No real phone and no real Safari were tested: only Chrome with a 4x slowdown. A real phone has a different GPU and a slower main thread.
- The 3D head's first frame is one long task (about 150 ms here, one synchronous `getProgramInfoLog` of about 110 to 150 ms inside it, when the graphics driver finishes linking). That is the driver, not our code, and it is the biggest part of the home page's blocking time. It was left alone.
- Scores of the live site cannot be re-measured until the change is deployed.
- The PC was busy (another project's video render, and Explorer using two cores all the time) while these numbers were taken, so absolute scores are lower than on a quiet PC, for both builds. Use the paired change, and measure again on a quiet PC if an exact figure matters.
- Blocking single files (`chunk-fault`): every extra and every shared file can fail without the page dying. The page's own files (the home page file, its small lazy-loader file, the error page file) sometimes show the friendly error page when blocked: a race between the runtime asking for the file and the failure arriving. The old build does it too (about 3 in 100 tries; the new one about 5 in 100, too few tries to tell them apart).
- Not every keyboard shortcut was tried on every browser: the early-key replay, the hand-over and the stopped browser actions of Ctrl+K and `/` (checked as `defaultPrevented`) were tested in Chrome only, not in Firefox or Safari.
