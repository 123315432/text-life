## 当前目标
- 8 平台适配中的 text-life 小游戏 adapter 迁移与本地 gate 收口

## 已确认事实
- `text-life` 是 Vite + TypeScript 单页项目，入口链路为 `index.html` -> `src/main.ts` -> `src/ui/app.ts`
- H5 端使用 `vite.config.ts` 的相对路径 base，并已有 H5 SDK facade
- APK 端已有 Capacitor Android，中央 TapTap release APK gate 当前 OK
- 微信/抖音/QQ 三端小游戏工程位于 `minigame/wechat`、`minigame/douyin`、`minigame/qq`
- `src/minigame/life-poc.ts` 是 core-backed Canvas PoC，打包真实 `src/core/game.ts` 逻辑
- 新增 `src/minigame/mini-adapter.ts`，抽出平台 API、canvas viewport、mini storage、按钮命中和触摸绑定
- `src/platform/runtime.ts` 已复用 `resolveMiniGameStorage()`，浏览器环境仍回退 `localStorage`
- 验证通过：`npm run build`、`npm run mini:build`、`npm run mini:check`、`npm run mini:smoke`
- 中央 readiness、小游戏平台工具 gate 和 8 平台总矩阵复跑后无新增阻塞；mini upload 仍因 AppID/auth 缺失为 NO

## 下一步
- 将同一 adapter 模式迁移到 `text-escape` 或 `text-xiuxian`
- 拿到真实 AppID/auth 后，用中央脚本写入三端 `project.config.json` 并跑平台工具 preview/upload
- 如继续扩事件或挑战，保持 `src/data/events.ts`、`src/data/translations.ts`、`src/data/challenges.ts` 成对维护

## 阻塞
- `project.config.json` 仍是占位 AppID，缺微信/抖音/QQ CI auth
- 当前目录 `D:\Code\text-life` 不是 git 仓库，无法确认提交历史、owner 或 blame
