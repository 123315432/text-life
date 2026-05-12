# Platform Targets

Date: 2026-05-11

This project is part of the 4 text games platform push.

Mainline platforms:
- WeChat Mini Game
- Douyin Mini Game
- QQ Mini Game
- TapTap
- itch.io
- GitHub Pages
- Poki
- GameDistribution

Out of mainline:
- bilibili is removed
- CrazyGames is reserve/re-review only
- Software copyright paperwork is not a current blocker

Local status:
- H5 line: `vite.config.ts` has been added with `base: './'` for relative H5 assets.
- Poki/GameDistribution H5 line: `src/platform/h5-platform.ts` now exposes a no-op safe facade for `initH5Platform`, loading finished, gameplay start/stop, and commercial break. Poki SDK is used when present or when host/referrer/query indicates Poki; GameDistribution loads only when `VITE_GAMEDISTRIBUTION_GAME_ID` is present, or uses an existing `window.gdsdk`. Poki init has a timeout, loading/gameplay state is replayed after SDK readiness, and GD ad fallback resumes if a pause event was observed.
- APK line: Capacitor Android exists; `android:debug` builds `android/app/build/outputs/apk/debug/app-debug.apk`.
- Mini-game line: storage/confirm runtime facade exists in `src/platform/runtime.ts`; `wx`/`tt`/`qq` sync storage is tried before browser `localStorage`, with browser fallback when mini storage fails. DOM rendering, share image canvas/download, and full core-backed platform game ports are not started.
- Mini-game PoC line: `minigame/wechat`, `minigame/douyin`, and `minigame/qq` each contain `game.js`, `game.json`, and `project.config.json`. `src/minigame/life-poc.ts` is bundled by `npm run mini:build` into all three `game.js` files and calls real `src/core/game.ts` APIs through a Canvas/touch shell. This is core-backed but still not a platform-tool-verified final mini-game upload package.
- Latest validation: `npm run build`, `npm run cap:sync`, low-memory `npm run android:debug`, central readiness script, `npm run mini:build`, `npm run mini:check`, `npm run mini:smoke`, and Playwright 390x844 mobile smoke passed for H5/APK/debug plus mini storage facade and WeChat/Douyin/QQ core-backed PoC shell.

Next platform work:
- Rebuild H5 and APK from current tree.
- Verify `dist/index.html` uses relative asset URLs.
- For Poki/GameDistribution, test on partner hosts with real SDK injection and a real `VITE_GAMEDISTRIBUTION_GAME_ID`.
- Use the mini-game adapter plan from `D:\Code\docs\text-games-platform-plan.md`.
