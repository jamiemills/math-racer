# Math Racer

A 60-second times-tables racing game made for kids aged 8–12. The car stays at the bottom while the road sweeps toward it; steer through the gate with the right answer, dodge puddles and cones, jump ramps, collect coins and power-ups, and drift through the corners.

Choose from a 30-car garage of original rear-profile renders: the six starter cars (**Bugatti Chiron**, **Koenigsegg Jesko**, **McLaren 720S**, **Lamborghini Aventador**, **Pagani Zonda** and the white **Volkswagen Golf**) plus **20 unlockable sports cars** and **four Formula 1 cars**.

The unlockable roster spans countries and includes the **BYD Yangwang U9 Xtreme**, **McLaren Speedtail**, **McLaren Artura**, **McLaren W1**, Ferrari SF90, Maserati MC20, Lamborghini Revuelto, Pagani Huayra, Porsche 911 GT3 RS, Mercedes-AMG GT Black Series, Audi R8 GT, Corvette Z06, Ford GT, Dodge Viper ACR, Nissan GT-R Nismo, Toyota GR Supra, Honda NSX Type S, Rimac Nevera, Aston Martin Valkyrie and Lotus Emira. Four fictional F1 team cars unlock at the highest career totals.

Career points from every race unlock cars on the **Garage** screen (30 cars across five pages). A **Customise** studio lets you change paint, interior colour, wheel finish and convertible roof for each car; F1 cars keep their open-wheel body and disable the convertible option. Cars are still cosmetic and all choices stay on the device.

The car art is original stylised vector artwork based on rear profiles, not manufacturer photography. No copyrighted car images are downloaded or embedded; the library stays offline and licence-safe.

**Live:** https://e53bf296708083c7.c5l2ubnmx35l.opentunnel.xyz
**Local:** http://127.0.0.1:4325

## Play

- Pick a car in the garage, then an age level:
  - **Age 8**: random 2×2 to 12×12, weighted towards friendlier factors.
  - **Age 10**: up to 12×12 with harder factors, missing-number questions and a faster car than Age 8.
  - **Age 12**: up to 20×20, the fastest car and the same missing-number challenge. Nobody gets 1× problems.
- **Steer** by dragging around the steering wheel, or with the left/right arrow keys (A and D also work).
- **Accelerate** by holding **GO** or the up arrow (W); brake with **SLOW** or the down arrow (S). Braking stretches the time you get to read a gate.
- The opening straight is deliberately slow; speed ramps up as the race goes on.
- **Answer gates** appear across all three lanes. Drive through the correct answer to earn 100 points and a mini boost.
- **Puddles** slow you down, **cones** bonk you, **ramps** launch jumps that clear both.
- **Coins** are 25 points each. **Shields** block one hit, **magnets** pull in coins, **boosts** speed you up.
- Quick swerves on the sweeping corners earn **drift points**.
- Races last 60 seconds and rank on the weekly and all-time leaderboards.

Settings let you turn **math questions off** (free driving; runs are practice and not ranked), toggle sound, enable calmer motion, switch the **Christmas theme** (on by default), add a **koala co-driver** (off by default) and choose a world. The **Your car** card links to the Garage and Customise screens. The steering wheel is sized for comfortable thumb steering on phones. The game also respects the device reduced-motion preference.

## Style themes

**Modern Studio** is on by default: a sophisticated dark interface with glass panels, Manrope typography, studio car thumbnails, a redrawn premium app icon and a refined racing HUD. Turn **Modern Studio style** off in Settings to restore the original bright arcade look; the choice is saved per player.

## Worlds

Pick a route from the **World** screen. Each has its own backdrop, scenery, road surface and weather:

| World | Look |
| --- | --- |
| Christmas Village (default) | Night snow village, decorated pines, snowmen, gifts, candy-cane curbs, snowfall |
| Aussie Coast | Ocean horizon, palms, sunny beach colours |
| Tokyo Neon | Night skyline, neon signs, rain and wet neon reflections |
| Alpine Pass | Snowy peaks, pines, snow banks |
| Desert Dunes | Mesas, cacti, dusty tan road |
| Tuscan Hills | Sunset vineyards, cypresses, cobblestones |

## Players, accessibility, sharing and offline

- **Players**: up to six named players on one device, each with their own progress, cars, customisations and settings. Existing single-player data is migrated automatically into the first profile.
- **Accessibility** (under Settings): left-handed control layout, larger text, spoken maths questions and a high-contrast mode. Calmer motion also lives in Accessibility.
- **Share card**: the result screen generates a prebuilt score card with the car, score, age level, world, medal and sticker news, using the native share sheet when files are supported and a download fallback otherwise.
- **Installable PWA**: a versioned service worker caches the game shell, modules and free-licensed car photos for offline play. An install button appears in Settings when the browser offers it.
- **Car info**: the Garage opens a full-screen paginated car encyclopedia with real Wikimedia Commons photos, country/type/unlock data, engine and performance specs, a fun fact and the photo’s author, licence and source link. Like the garage, it shows six cars per page in portrait (2x3) and ten in short landscape (5x2).

## Fun, streaks and stickers

- **Daily streak** rewards show up on the home stats row.
- **13 sticker achievements** and a sticker book live in Settings.
- **Three missions per race** (coins, gates, jumps, drift, near misses, speed, gifts, golden gate) pay out bonus coins.
- **Turbo start** by holding GO when the lights change, plus combo x3/x5/x8 celebrations, hat-trick shields, golden gates, mystery gifts, near-miss points, smooth-landing bonuses, drift chains and speed milestones.
- **Medals and personal bests** on the result screen, a **top-speed** stat, a **horn**, a robot **coach** with cheers, and a **crown** for the weekly leaderboard leader.
- **Christmas extras** include festive music and bells, a Santa hat on the car, gift pickups, decorated gates and lights along the barriers. They are on by default and can be switched off.
- **Weather** (snow, rain, dust) follows the world and is reduced in calmer motion.
- **Koala co-driver**: switch it on in Settings and a detailed koala rides in the driver's seat of whichever car you race, visible in the garage, showroom, customiser and race. It is off by default.
- **Daily gift chest** on home, **XP/rank progression** with titles, **per-level personal bests**, a **rival chase bar**, **world stamps**, rare **diamond** pickups worth 5 coins, green **boost pads**, **festive double coins**, a **perfect-run bonus** and occasional **missing-number questions** round out the collection.
- Every non-home screen has a **Home button that hard-refreshes** back to the start; layouts are tuned to fit without vertical scrolling on phones in portrait and landscape.

## Run locally

Requires Node 24 (for `node:sqlite`). There are no npm dependencies.

```sh
npm start
# http://127.0.0.1:4325
```

The SQLite database defaults to `~/.local/state/math-racer/game.db`. Override it with `MATH_RACER_DB`. Set `TRUST_PROXY=1` only when the process sits behind a trusted proxy such as opentunnel.

## Quality gate

```sh
npm run verify        # static checks + unit and server contract tests
npm run test:live     # read-only smoke; BASE_URL=https://... npm run test:live
```

The server contract tests use a temporary database and ephemeral port. Static checks cover the manifest, icons, asset references, zoom lock, focused tests and debug leftovers.

## API

| Route | Description |
| --- | --- |
| `GET /api/health` | Liveness and database availability. |
| `GET /api/leaderboard?period=weekly\|all&limit=20` | Ranked scores. Weekly is derived from `created_at >= Monday 00:00 UTC`. |
| `POST /api/score` | Validated score submission. Returns 201 (new), 200 (duplicate within 5 s), 400 (invalid), 429 (rate limited) or 503 (writes disabled). |

Score is recomputed on the server:

```text
floor(distance / 10) + coins × 25 + correct × 100 + jumps × 40 + drift
```

Only runs with math enabled and a 60-second duration are accepted. Names are NFKC-normalised, stripped of control and bidi characters, grapheme-bounded to 2–16, checked against links, emails and a small kid-safe blocklist. Bodies are capped at 8 KB. Writes are limited per IP + client (1 per 5 s, 20 per hour) and IPs are stored only as a truncated SHA-256 of a per-process salt (`MATH_RACER_SALT` may pin it). The database uses WAL, a busy timeout and prepared statements, and lives outside the served tree.

## Deployment

```sh
mkdir -p ~/.local/state/math-racer
systemctl --user daemon-reload
systemctl --user enable --now math-racer.service
opentunnel route add 4325
opentunnel status
curl -fsS https://<route>.<tunnel-id>.opentunnel.xyz/api/health
```

The served root is `public/`. The repository root is never served. Logs and the database stay in `~/.local/state/math-racer/`.

## Architecture

```text
public/            static client served in production
  index.html       screens: home, settings, leaderboard, game, result
  styles.css       safe-area, dvh, touch contract, responsive layout
  src/main.js      screens, HUD wiring, submission
  src/game.js      fixed-timestep canvas racer, math gates, obstacles, power-ups
  src/controls.js  draggable steering wheel, GO / SLOW pedals, control input
  src/cars.js      garage roster, showroom, thumbnails and car sprites
  src/customize.js paint/interior/wheel palettes and per-car configuration
  src/worlds.js    world themes, road treatments and previews
  src/profiles.js  multi-player profiles and profile-scoped storage
  src/carinfo.js   car specs and quick facts
  src/carstories.js long-form car histories for the one-page story panel
  src/car-photos.js generated Wikimedia photo paths and credits
  src/share.js     score-card renderer and native-share/download helper
  src/progress.js  streak, stickers, missions, coins, best score, medals
  src/score.js     score formula shared by client and server
  src/math.js      question decks and plausible distractors
  src/audio.js     gesture-unlocked WebAudio engine, SFX, music
public/fonts/     self-hosted Manrope variable font (SIL OFL 1.1)
public/images/cars/ free-licensed car photos with credits
public/service-worker.js  offline shell, runtime image cache, updates
server/
  server.js        one Node process: static files + JSON API
  store.js         SQLite leaderboard
  validate.js      name and score validation, score recomputation
  rate-limit.js    in-memory sliding window
  static.js        path-safe static handler
test/              node:test unit and server contract suites
scripts/           static checks, icon generation, live smoke
.agents/docs/      build notes and decisions
```

## Privacy

No accounts, cookies, analytics or third-party requests at runtime. The device stores per-player settings, racer name, selected car/world, customisations, a random client id and local progress in `localStorage`. Car photos are bundled locally from Wikimedia Commons under their listed free licences; each car detail page shows the photographer, licence and source link. Submitting a score publishes the chosen display name, table, score and components on the leaderboard. Raw IP addresses are not stored.

## Known gaps

- CI workflows are not configured in this repository yet; run `npm run verify` before deploying.
- Some car photos are representative angles (and the fictional F1 entries use representative open-wheel photos); exact rear/rear-quarter free photos are not available for every model.
- Read-aloud speech depends on the device voice; it degrades silently when speech synthesis is unavailable.
- The modern UI uses the self-hosted Manrope font under the SIL Open Font License; see `public/fonts/OFL.txt`. The app icon is original procedural artwork.
- Automated browser coverage is Chromium; a real iOS Safari and Android device pass is still required for audio, share-free PWA install and silent-switch behaviour.
- Weekly ranking is derived from the scores table at query time; no `league_weeks` snapshots yet.
- Rate limiting is in-process; run a single writer process.
- Car artwork is original stylised canvas art inspired by the rear silhouettes of the named models. It is not licensed, affiliated or photographic; the cars have identical performance. Licenced manufacturer photography would have to be supplied separately.
