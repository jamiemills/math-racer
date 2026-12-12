# Age Levels, No-Scroll Layouts and Home Refresh Plan

Date: 2026-12-12

## Request

- Random age-appropriate times tables: Age 8 = 2×2–12×12, Age 10 = up to 12×12 but harder, Age 12 = up to 20×20. No 1× questions. Age 10 slightly faster than Age 8; Age 12 faster still.
- No screen may require vertical scrolling.
- A hard-refresh Home button on every screen.
- Add 10 more additive/engaging features.

## Delivered

1. Random weighted question pools per age level with missing-number questions.
2. Level speed multipliers (1.0 / 1.08 / 1.16).
3. Daily gift chest.
4. XP, ranks and titles.
5. Per-level personal bests.
6. Rival PB chase bar in the HUD.
7. World completion stamps.
8. Diamond pickups.
9. Boost pads.
10. Festive double coins.
11. Perfect-run bonus.
12. Compact no-scroll layouts for home, settings, worlds, leaderboards and results in portrait and short landscape.
13. Hard-refresh Home controls on every non-home screen and in the pause overlay.

## Verification

- Unit and contract tests updated; `npm run verify` passes.
- Layout measurements: home/settings/world/leaderboard/result fit at 390×844, 375×667 and 844×390 (result hides side cards in short landscape).
- Chromium checks for Age 12 questions, daily chest, rival bar, world stamps, hard-home query-busting, result XP/stickers/missions and leaderboard row limits.
