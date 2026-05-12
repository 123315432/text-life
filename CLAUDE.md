# Project Graph Workbench

## 目标
- 把当前仓库维护成一个持续更新的项目图谱，而不是一次性阅读
- 先建立结构骨架，再围绕当前任务补关系边
- 把确认事实、未决问题、handoff 状态落到 analysis/graph-workbench/

## 图谱分层
- 代码结构图：入口、模块、调用链、存储、依赖
- 运行关系图：请求流、任务流、状态流、错误扩散路径
- 决策记忆图：需求变化、事故、结论、owner、阻塞
- 快照层：阶段性关系图、报告、导出物

## 工作规则
- 默认只保留一个主实时 watcher：Axon 或 CodeGraphContext
- 不要把大段源码写进记忆层，只存事实、关系、结论、证据
- 更新 inventory.md / questions.md / handoff.md / graph-state.json
- 大改理解结构后，再刷新 snapshots/

## 开始任务前必读
先读 analysis/graph-workbench/inventory.md 和 analysis/graph-workbench/handoff.md，了解项目结构和当前进展，再动手。

## 常用路径
- analysis/graph-workbench/inventory.md
- analysis/graph-workbench/questions.md
- analysis/graph-workbench/handoff.md
- analysis/graph-workbench/graph-state.json

## 本次已完成阶段
- 2026-05-07 team1 图谱/文档：补齐 `analysis/graph-workbench/inventory.md`、`questions.md`、`handoff.md`、`graph-state.json`，并同步 `docs/STATUS.md` 快照。
- 2026-05-08 team1 收口：完成整包中英文翻译、明确 bug 修复、UI/玩法优化、图谱快照、构建验证和 Playwright 桌面/移动端冒烟；当前核对为 43 个事件、8 个职业、14 个成就。
- 2026-05-08 资产收口：删除未引用的 Vite/旧模板残留 `src/counter.ts`、`src/assets/vite.svg`、`src/assets/typescript.svg`、`public/icons.svg`；`src/assets/hero.png` 暂保留为未引用自定义候选资产。
- 2026-05-10 命运挑战系统：新增开局挑战选择、目标追踪、挑战生效锁定、死亡结算挑战完成度和结算徽章；`npm run build` 与轻量静态检查通过。

## 文件结构/接口变化摘要
- 新增/维护翻译中心 `src/data/translations.ts`，`src/core/game.ts` 负责生成 prompt/history 英文字段，`src/ui/render.ts` 负责 locale 渲染与旧存档回退。
- 新增挑战数据中心 `src/data/challenges.ts`，当前包含 3 个命运挑战、9 个挑战目标、4 个结算徽章。
- `GameState` 增加 `locale`、`challengeId`、`challengeApplied`；`DeathSummary` 增加挑战名称/徽章/完成度和结算徽章字段；旧 v1 存档缺字段时默认自由人生并保持兼容。
- UI 新增语言切换、成就架、命运挑战开局牌组、目标进度条、死亡结算挑战徽章和完成度展示；核心入口、npm scripts 和 localStorage key 均未变化。
- 2026-05-10 平台适配：新增 `vite.config.ts` 并设置 `base: './'`；`package.json` 增加 `cap:sync` 和 `android:debug`；中央 readiness 脚本显示 H5/APK debug 基线 OK。
- 2026-05-10 小游戏适配 PoC：新增 `src/platform/runtime.ts`，`src/core/game.ts` 存档读写改走 `readTextStorage` / `writeTextStorage` / `removeTextStorage`，浏览器仍回退 `localStorage`，小游戏环境优先尝试 `wx/tt/qq.*StorageSync`；小游戏同步存储抛错时会继续回退浏览器存储。
- 2026-05-10 H5 SDK facade：新增 `src/platform/h5-platform.ts`，提供 PokiSDK / GameDistribution gdsdk 的 no-op 安全生命周期和插屏封装；`src/main.ts` 在 mount 前初始化、mount 后上报 loading finished；`src/ui/app.ts` 在推进/选择时 gameplayStart、死亡结算时 gameplayStop、转世/重开前低风险调用 commercialBreak。
- 2026-05-10 平台验证：`npm run build`、`npm run cap:sync`、`npm run android:debug` 通过；中央 readiness 脚本显示 H5/APK/debug 和 mini storage facade OK。
- 2026-05-11 H5 SDK facade 收口：Poki init 增加超时，loading/gameplay intent 会在 SDK ready 后补发；GameDistribution 预注入 `gdsdk` 时重新绑定 pause/start 回调，广告超时后若观察到 pause 会恢复回调状态。
- 2026-05-11 平台验证：`npm run build`、`npm run cap:sync`、低内存 `npm run android:debug`、中央 readiness 与 Playwright 390x844 移动视口冒烟通过；小游戏工程仍未开始。
- 2026-05-11 三端小游戏 PoC：新增 `minigame/wechat`、`minigame/douyin`、`minigame/qq` Canvas 入口与 `game.json` / `project.config.json`，先验证微信/抖音/QQ 小游戏工程壳、`platformApi.createCanvas`、同步存储、触摸输入和生命周期；新增 `npm run mini:check` 静态校验并通过。
- 2026-05-11 core-backed 小游戏 PoC：新增 `src/minigame/life-poc.ts`、`scripts/build_minigame_poc.py`、`scripts/smoke_minigame_poc.cjs`；`npm run mini:build` 将真实 `src/core/game.ts` 逻辑打进三端 `game.js`，`npm run mini:smoke` 用 fake `wx`/canvas/touch VM 跑通加载、推进一年、选择事件和核心存档写入。
- 2026-05-11 小游戏 adapter 迁移：新增 `src/minigame/mini-adapter.ts`，抽出 `resolveMiniGameApi`、`createCanvasViewport`、`readViewportSize`、`hitButton`、`bindTouchButtons`、`resolveMiniGameStorage`；`src/minigame/life-poc.ts` 复用 adapter 的 canvas/touch/button，`src/platform/runtime.ts` 复用 adapter 的 mini storage 并保留浏览器 localStorage fallback；`npm run build`、`npm run mini:build`、`npm run mini:check`、`npm run mini:smoke` 通过。
- 已移除未引用模板资产，`public/` 当前只保留 `favicon.svg`，`src/assets/` 当前只保留未接入的 `hero.png`。
- 后续继续扩玩法时保持事件数据和 `EVENT_TRANSLATIONS` 成对更新；扩挑战时优先维护 `CHALLENGES`、目标函数和中英文文案成对完整。
