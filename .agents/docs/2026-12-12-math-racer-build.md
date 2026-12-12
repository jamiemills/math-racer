# Math Racer build notes

Date: 2026-12-12

## Request

A kid-friendly (8–12) car racing game: car fixed near the bottom, road scrolling toward the player, pick the 8/10/12 times tables on the landing page, answer gates that unlock bonuses, obstacles (puddles), sweeping corners, jumps, drifting, a settings page that can disable math questions, a leaderboard, and a public opentunnel URL.

## Assumptions

- "8, 10 or 12 level math problems" means the 8, 10 and 12 times tables (factors 2–12), matching "pick different times tables problems".
- A run is a 60-second sprint so kids get finite, replayable sessions and the leaderboard compares like with like.
- Turning math off makes the run practice-only and unranked; this keeps the leaderboard fair.
- The leaderboard is server-authoritative; the client never submits the final score, only distance and collectible/answer components.
- Single Node process, `node:sqlite`, no npm dependencies. Static root is `public/`; repository internals are never served.

## Game design

- Fixed-timestep loop with clamped delta and capped catch-up (60 Hz), render in `requestAnimationFrame`.
- Three-lane vertical road with perspective projection and a multi-sine road-centre curve for sweeping corners.
- Car steers continuously (pointer drag or arrows) with lateral velocity used for drift points.
- Event scheduler spawns coin lines, cones, puddles, ramps, power-ups (shield/magnet/boost) and math gates. Gates use three lanes, one correct answer, plausible distractors from neighbouring products.
- Jumping (ramps) grants immunity to cones and puddles; shields absorb one hit; magnets widen coin pickup; boosts raise speed.
- 60-second timer, score = `floor(distance/10) + coins×25 + correct×100 + jumps×40 + drift`.
- The car starts at 160 speed units/s and ramps to 360 over the minute; the first gate is forced early so the opening question arrives with plenty of reading time.
- HUD shows time, score, speed, live question with an approach bar, combo, power-up chips, and pause/mute.
- Driving controls: a draggable three-spoke steering wheel with a per-car accent, and GO / SLOW pedals. Arrow keys mirror steering and throttle for keyboard play. The wheel self-centres when released; throttle ramps in and out. Braking deliberately extends gate reading time.

## Car studio and graphics pass

- Six rear-view car sprites rendered procedurally to offscreen canvases, each with its own silhouette rather than a shared body shape: wide flat Bugatti Chiron, hourglass-hipped Koenigsegg Jesko, sculpted McLaren 720S, angular Lamborghini Aventador, curvy Pagani Zonda with its quad exhaust cluster, and a boxy white Volkswagen Golf. Distinct lights, wings, exhausts, diffusers, carbon surfaces, glass shapes (including the Zonda oval), paint gradients, wheel arches and badges. The sprites are drawn at a 1.22 height/width ratio so the cars sit low and wide.
- Garage strip on the landing page renders the same sprites into thumbnails; the hero is a dark showroom with spotlight, floor grid and reflection. Choice persists in localStorage and is cosmetic only.
- Environment overhaul: layered mountains, glowing sun, volumetric clouds, grass and asphalt textures, tyre-wear ribbons, beveled rumble strips, guardrails, flowers, conifers and broadleaf trees, roadside maths billboards, depth haze, vignette, boost speed lines.
- Objects redrawn: spinning coins with embossed stars, reflective puddles with ripples, shaded traffic cones, carbon ramps with neon chevrons, glass power-up badges, and full answer gantries with steel posts, checkered beams and hanging answer panels.

## Platform and UI

- `viewport-fit=cover`, safe-area insets, `100dvh` fallback chain with `--app-height` from `visualViewport`, coalesced resize in rAF.
- Canvas sized from its CSS rectangle with DPR capped at 2.
- Separate screens for home, settings, leaderboard, game and result; no framework.
- Home: 8/10/12 table picker, start race, settings, leaderboard, installable PWA manifest, generated PNG icons and SVG favicon.
- Settings: math on/off, sound, calmer motion. Reduced-motion media query respected.
- Audio: lazy WebAudio graph on first gesture, compressor + buses, engine oscillator tied to speed, synth SFX, look-ahead music scheduler, suspend on hidden pages.

## Server

- `node:http` single process; static handler denies traversal, dotfiles and backslashes; sends `nosniff`, `no-referrer`, `DENY` framing and `no-cache`.
- SQLite in WAL with busy timeout, prepared statements and indexes; DB outside repo (`~/.local/state/math-racer/game.db`).
- Weekly view: `created_at >= Monday 00:00 UTC`; ranks derived at query time.
- Validation: NFKC names, grapheme bounds, link/email rejection, blocklist; component ranges; score recomputation; 60-second duration window.
- Abuse controls: 8 KB body cap, per-IP+client sliding window, truncated salted IP hashes, duplicate window returns 200.
- `/api/health`, read-only mode for smoke servers, graceful shutdown checkpoint.

## Verification

- `npm run verify`: static checks plus 16 `node:test` tests (question generation, validation, score recomputation, health, static/traversal, submission lifecycle, duplicates, rate limits, read-only mode, UTC week boundary).
- Playwright Chromium pass at 390×844 and 844×390: home, gameplay (countdown, gates, obstacles, HUD), pause/resume/quit, math-off practice mode, full 60-second race, result, submission, leaderboard render. No console or page errors.
- Live smoke: `BASE_URL=https://<route> npm run test:live`.

## Deployment

- systemd user service `math-racer.service` on 127.0.0.1:4325 with `TRUST_PROXY=1`, logs and DB under `~/.local/state/math-racer/`.
- `opentunnel route add 4325` publishes a random public hostname.

## Known gaps

- No service worker/offline claim.
- No CI workflows in this repository yet.
- WebKit/iOS and Android real-device passes remain manual.
- Weekly ranks are not snapshotted into a history table.
- Rate limiting is in-memory, single-process.


## 2026-12-12 engagement, Christmas and worlds update

- Added six worlds with previews: Christmas Village, Aussie Coast, Tokyo Neon, Alpine Pass, Desert Dunes, Tuscan Hills. Each changes sky, backdrop, scenery props, road treatment (asphalt/wet/snow/sand/cobble), curbs, haze and weather.
- Christmas theme is on by default: festive village backdrop, snowfall, jingle-style music with sleigh bells, Santa hat on the car, gift pickups, decorated pines, snowmen, gifts, candy-cane curbs, wreath/string-lit gates, festive question card and barrier lights. Toggle in Settings; turning it off switches away from Christmas Village.
- Added 20 engagement features: daily streak, 13 sticker achievements with sticker book, three per-run missions, turbo start, combo milestones, hat-trick shields, golden gates, mystery gifts with random rewards, near-miss bonuses, smooth-landing bonuses, drift chains, medals and personal bests, speed milestones/top-speed stat, horn button, robot coach cheers, weekly leaderboard crown, Christmas theme, six worlds/road treatments, festive audio/car costume and dynamic weather.
- Profile storage: `math-racer-profile-v2` for streak, coins, best score and stickers. Missions and new stickers render on the result screen; mission rewards and sticker unlocks add local coins.
- Verified in Chromium across all six worlds, a full 60-second race, mission completion, 4 sticker unlocks, silver medal, PB, submission and leaderboard. Server contract unchanged.


## 2026-12-12 age levels, no-scroll and home refresh

- Replaced the 8/10/12 times-table pickers with random age-level pools: Age 8 draws weighted 2×2–12×12 pairs, Age 10 draws a harder 2–12 mix with more missing-number questions, and Age 12 goes to 20×20. Factor 1 is never used. Level speed multipliers are 1.0 / 1.08 / 1.16, so older levels are faster.
- Added 10+ extra engagement systems: daily gift chest, XP and driver ranks/titles, per-level personal bests, rival PB chase bar, world stamps, diamond pickups (5 coins), boost pads, festive double coins, perfect-run bonus and missing-number questions.
- Reworked every screen to fit without vertical scrolling at 390×844, 375×667 and landscape 844×390; leaderboards reduce to 8 rows on shorter screens and 5 in short landscape.
- Added a hard-refresh Home button to Settings, World, Leaderboard, the game HUD, the result screen and the pause menu. It cache-busts with `?fresh=<timestamp>` and reloads at home.
- Server distance ceiling raised to 65,000 for the faster Age 12 runs. Score contract otherwise unchanged.


## 2026-12-12 car roster, garage and customisation

- Expanded to 30 cars: six starters, 20 career-point sports cars and four fictional F1 cars. Countries covered include China (BYD Yangwang U9 Xtreme), UK (McLaren Speedtail/Artura/W1, Aston Martin Valkyrie, Lotus Emira), Italy, Germany, USA, Japan, Croatia, Sweden and France.
- Added a paginated Garage (6 cars per page, five pages) with career-point unlock thresholds, lock requirements, selected state and F1 category labels. Career points are now accumulated from every result and shown on home and in the garage.
- Added a Customise screen: stock or 10 paint colours, five interior colours, five wheel finishes, and a convertible toggle for road cars. Configuration is stored per car and used in the garage, hero showroom, customise preview and in-race sprite. F1 cars disable the convertible option.
- Added new body archetypes (speedtail and track), a dedicated open-wheel F1 rear renderer, and original silhouette tuning for the new roster. No manufacturer photographs were downloaded or embedded; the artwork remains original and licence-safe.
- File-based sprite cache is now an LRU with a 14-sprite ceiling to keep 30-car garage memory bounded.
- Verified all five garage pages, locked unlock messaging, F1 selection/customisation, convertible rendering in-race, career unlocking (test run unlocked BYD + Speedtail), and no-scroll layouts at 390×844, 375×667 and 844×390.


## 2026-12-12 koala co-driver and wheel usability

- Enlarged the steering wheel from 108–146 px to 140–184 px (112–138 px in short landscape) and removed the old redundant steering hint that collided with the larger controls; the coach now gives the first controls tip.
- Added a default-off Koala co-driver setting. Enabled koalas render in the selected car's driver seat in the hardtop rear glass, convertible cabin, Golf hatch and F1 cockpit. Koala art is a layered procedural render with fur strokes, gradient head/ears, muzzle, nose, eyes and highlights. The sprite cache key includes the koala flag, and the setting persists.
- Added koala indicators on the home car card, garage selected thumb and customise preview. Spoiler hint: all car art remains original; no manufacturer photos are embedded.
- Verified koala persistence, koala in Bugatti/F1/Golf, enlarged wheel bounds, small-phone settings fit, and no page errors.


## 2026-12-12 Reach pack, profiles, accessibility and car info

- Added per-player profiles (up to six) with profile-scoped settings, progress, cars, customisations and client IDs. Existing legacy storage is copied into the first profile on migration. Profiles screen supports create, switch and delete.
- Added an Accessibility screen: left-handed controls, larger text, read-aloud questions via SpeechSynthesis, and high contrast. All persist per profile.
- Added prebuilt score-card sharing with native file share, AbortError handling and download fallback; result screen shows Share.
- Added a versioned service worker (math-racer-v8) that precaches the shell/modules, preloads the 30 car photos, caches images at runtime, serves navigations network-first with offline fallback and APIs network-only. Added the beforeinstallprompt install button.
- Added car info gallery/detail screens with 30 Wikimedia Commons photos under CC0/CC BY/CC BY-SA licences. Detail pages show 10+ specs, a fun fact, availability/unlock and full per-photo credit links. Photo credits saved to .agents/docs/car-photo-credits.md. Fetching is reproducibly scripted with rate-limit-aware batching.
- Verified profile migration, create/switch, no-scroll layouts at 390x844/375x667/844x390, left-handed controls, offline reload after SW activation, share-card download, info photo loading/credits and unlock flow. `npm run verify` and the live smoke pass.


## 2026-12-12 Modern Studio theme

- Added a default-on Modern Studio visual theme: deep navy glass surfaces, cyan/teal accent rails, Manrope typography, studio-dark car thumbnails, restyled game HUD (dark question card, flat pedals, glass pills), modern garage/profile/info/result pages, and a redrawn app icon/favicon.
- Added a persisted `modernStyle` setting (default true) and switch in Settings; classic bright styles remain untouched and return immediately when switched off.
- Moved Calmer motion into the Accessibility screen to keep Settings within one screen.
- Garage is now a full-height 2x3 portrait grid (5x2 in short landscape), six cars per page, with flexible studio cards; the F1 set fills the final page.
- Car info gallery matches the garage: full-screen 2x3 portrait (six cars) and 5x2 short-landscape (ten cars) pages with photos flexing to fill each card; the note and pager stay pinned and pages reflow on resize.
- Car detail pages are full-height, single-page layouts with photo, specs, facts and two-to-three-column long-form histories; short landscape uses a full-width story band and hides secondary specs/facts to keep everything on one page.
- Car thumbnails accept a modern flag and use a dark studio backdrop in the modern theme; canvas game text uses Manrope in modern mode.
- Font is self-hosted (Manrope, OFL) and cached; service worker bumped to v12. Manifest and meta theme colours are dark by default.
- Verified theme toggle/fallback, Manrope loading, app icon generation, settings/garage/detail fit at 390x844, 375x667 and 844x390, and no console errors.
