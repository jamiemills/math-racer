# Fun, Engagement and Christmas/Worlds Overhaul Plan

Date: 2026-12-12
Repo: math-racer

## Request

1. Find 20 ways to make the game more fun, addictive and engaging for kids 8–12.
2. Major overhaul of an optional Christmas theme, on by default.
3. A selection of international backgrounds and road treatments.
4. Build the plan and keep looping until everything is implemented.

## The 20 engagement features (all to be built)

| # | Feature | What the player sees |
| --- | --- | --- |
| 1 | Daily streak | Home stats show a day streak; logging in on consecutive days grants coins and a cheer. |
| 2 | Sticker achievements | 13 unlockable stickers with a sticker book in Settings; new unlocks celebrated on the result screen. |
| 3 | Run missions | Three randomised missions per race (coins, gates, jumps, drift, near misses, speed, gifts, golden gate), tracked in the HUD and paid out on the result screen. |
| 4 | Turbo start | Holding GO when the lights turn green awards a launch boost and "TURBO START!" celebration. |
| 5 | Combo milestones | Combo x3/x5/x8 trigger fireworks, cheers and bonus coins. |
| 6 | Hat-trick shield | Every third correct answer in a row grants a shield. |
| 7 | Golden gates | Rare gold gates pay bonus coins and appear with gold styling. |
| 8 | Mystery gifts | Wrapped gift pickups grant a random shield, magnet, boost or coins. |
| 9 | Near misses | Squeezing past cones and puddles awards "CLOSE!" drift points and counts toward missions. |
| 10 | Perfect landings | Landing after a ramp awards extra drift points and a "SMOOTH LANDING!" cheer. |
| 11 | Drift chains | Sustained drifting pays coins at intervals, making drifting worth chasing. |
| 12 | Medals and personal bests | Bronze/Silver/Gold medals, personal-best tracking and a new-best celebration. |
| 13 | Speed milestones and top speed | Speed thresholds award coins; top speed is tracked on the result screen. |
| 14 | Horn button | A beeping horn with car wiggle and floating "BEEP BEEP!" text. |
| 15 | Coach mascot | A small robot coach gives timed cheers and mission callouts. |
| 16 | Weekly crown | Leaderboard rank #1 is shown with a crown/champion treatment. |
| 17 | Christmas theme (on by default) | Snowy village world, snowfall, festive music/bells, Santa hat, gift pickups, decorated gates and candy-cane curbs. Toggle in Settings. |
| 18 | International worlds + road treatments | Aussie Coast, Tokyo Neon, Alpine Pass, Desert Dunes, Tuscan Hills and Christmas Village, each with its own backdrop, scenery, palette and road surface. |
| 19 | Festive audio and car costume | Jingle-style music, sleigh-bell coins, Santa hat on the chosen car, wreaths and string lights on gates. |
| 20 | Dynamic weather | Snow, rain and dust particles per world/festive mode, respecting calmer motion. |

## World set

| World | Backdrop | Scenery | Road treatment |
| --- | --- | --- | --- |
| Christmas Village (default) | Night snow village, stars/moon | Decorated pines, snowmen, gifts, candy canes | Icy asphalt, candy-cane curbs, snow banks |
| Aussie Coast | Ocean band, sunny horizon | Palms, bushes, beach signs | Sun-warmed asphalt |
| Tokyo Neon | Night skyline, neon windows | Street lamps, neon boards | Dark wet asphalt with reflections |
| Alpine Pass | Snowy mountains | Pines, rocks | Dark asphalt, snow banks |
| Desert Dunes | Mesas and warm haze | Cacti, rocks | Dusty tan asphalt |
| Tuscan Hills | Sunset hills | Cypresses, vine rows | Cobblestone |

## Implementation phases

1. **Foundation**: settings for world/Christmas; progress profile (streak, best, stickers, coins); missions generator; worlds module and previews.
2. **Worlds + Christmas in game**: world palettes/backdrops, scenery props, road treatments, weather, festive car/gate/pickup styling, festive music and bells.
3. **Engagement gameplay**: turbo start, combo/hat-trick, golden gates, gifts, near misses, landing bonus, drift chains, speed milestones.
4. **UI**: home stats and World button, world selection screen, Christmas setting, sticker book, HUD mission chip, horn, coach, medal/PB/missions/stickers on result, weekly crown.
5. **Verification**: static checks, unit tests, Playwright passes for controls, Christmas world, other worlds, missions, streak, achievements, results; live smoke.
6. **Docs/deploy**: README, build notes, live smoke against the opentunnel URL.

## Acceptance criteria

- Christmas theme is on by default and can be turned off; switching worlds updates the in-game backdrop, scenery, road and weather.
- All 20 features are observable in a normal session (no hidden debug-only paths).
- Server score contract unchanged: leaderboard score still recomputes from distance, coins, correct, jumps and drift.
- No console/page errors in Chromium; pause/controls still work; live smoke passes.


## Status

Implemented and verified on 2026-12-12. All six worlds, Christmas defaults/toggle, 20 engagement features, profile persistence, result screens and leaderboard crown are live. Chromium checks covered every world, a full race, missions, sticker unlocks, medals, personal best and score submission; `npm run verify` and the live smoke pass.
