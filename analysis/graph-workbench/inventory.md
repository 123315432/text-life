# text-life Inventory

## 项目快照
- 路径：`D:\Code\text-life`
- 类型：Vite + TypeScript 单页项目，`package.json` 设置 `"type": "module"`。
- 脚本：`npm run dev` -> `vite`，`npm run build` -> `tsc && vite build`，`npm run preview` -> `vite preview`。
- 外部开发依赖：`typescript`、`vite`。
- 入口链路：`index.html` 加载 `/src/main.ts`，`src/main.ts` 导入 `src/style.css` 并调用 `mountGame(root)`。
- 本轮索引时间：`2026-05-08T01:00:00+08:00`。

## 目录结构
- `src/`：运行代码和样式。
- `src/core/`：类型、工具函数、游戏状态机和存档逻辑。
- `src/data/`：职业、成就、事件数据池。
- `src/ui/`：DOM 挂载、点击分发、HTML 字符串渲染。
- `public/`：静态 favicon 资源。
- `docs/`：项目状态快照。
- `analysis/graph-workbench/`：图谱盘点、问题、交接和图状态。

## 已确认文件角色
- `index.html`：定义 `#app` 根节点、`theme-color`、favicon，并加载 `/src/main.ts`。
- `src/main.ts`：导入全局样式，查找 `#app`，调用 `mountGame`。
- `src/ui/app.ts`：持有当前 `GameState`，调用 `loadGame() ?? createNewGame()` 初始化，监听 `[data-action]` 点击并分发到核心动作。
- `src/ui/render.ts`：根据 `GameState` 生成页面 HTML，包含年龄、属性雷达、事件选择、历史、死亡结算、职业池、成就架、语言切换和控制按钮。
- `src/core/types.ts`：定义 `Stats`、`Prompt`、`HistoryEntry`、`DeathSummary`、`CareerDef`、`AchievementDef`、`EventDef`、`GameState` 等类型。
- `src/core/utils.ts`：定义 `SAVE_KEY = 'text-life.save.v1'`，以及属性归一化、随机、加减属性、标签文案、序列化等工具。
- `src/core/game.ts`：集中实现生命周期、事件抽取、职业选择、属性变化、成就检测、死亡结算、转世、重置和 localStorage 读写。
- `src/data/careers.ts`：导出 `CAREERS`，本轮确认 8 个职业定义。
- `src/data/achievements.ts`：导出 `ACHIEVEMENTS`，本轮确认 14 个成就定义，包含中英文名称与描述。
- `src/data/events.ts`：导出 `EVENT_POOL`，本轮确认 43 个事件定义。
- `src/data/translations.ts`：中英文翻译中心，覆盖阶段、出身、家庭、天赋、评级、死亡原因、事件标题/正文/选项，以及旧存档选项回退。
- `src/style.css`：当前视觉主题为暖色系，根变量包含 `--bg: #f5e9dd`、`--accent: #c85f39` 等。
- `public/favicon.svg`：当前 favicon 使用暖色渐变。
- `src/assets/hero.png`：当前未被入口链路引用，暂保留为自定义视觉候选资产。
- `src/counter.ts`、`src/assets/vite.svg`、`src/assets/typescript.svg`、`public/icons.svg`：已确认无运行引用并删除，属于 Vite/旧模板残留。

## 已确认依赖边
- `index.html` -> `src/main.ts`：浏览器模块入口。
- `src/main.ts` -> `src/style.css`：全局样式入口。
- `src/main.ts` -> `src/ui/app.ts`：挂载游戏。
- `src/ui/app.ts` -> `src/core/game.ts`：调用 `loadGame`、`createNewGame`、`advanceYear`、`resolvePrompt`、`rebirth`、`resetGame`、`clearSave`、`saveGame`。
- `src/ui/app.ts` -> `src/ui/render.ts`：调用 `renderApp(state)` 更新 DOM。
- `src/ui/render.ts` -> `src/core/game.ts`：读取 `getCareerName`、`getStage`。
- `src/ui/render.ts` -> `src/core/utils.ts`：读取 `clamp`、`formatStatDelta`、`highestStat`、`statLabel`。
- `src/ui/render.ts` -> `src/data/careers.ts`：渲染职业池。
- `src/ui/render.ts` -> `src/data/achievements.ts`：渲染成就架和死亡结算成就。
- `src/ui/render.ts` -> `src/data/translations.ts`：渲染英文 UI、历史和旧存档回退文案。
- `src/core/game.ts` -> `src/data/careers.ts`：职业列表、职业加成和职业标签参与状态变化。
- `src/core/game.ts` -> `src/data/events.ts`：按年龄阶段和权重抽取事件。
- `src/core/game.ts` -> `src/data/achievements.ts`：检测并写入成就 ID。
- `src/core/game.ts` -> `src/data/translations.ts`：生成英文 prompt、历史、出生和死亡结算文案。
- `src/data/*` -> `src/core/types.ts`：数据定义使用核心类型约束。

## 运行状态流
- 初始化：`mountGame` 读取 localStorage，读不到时创建新游戏。
- 推进年份：`advanceYear` 只在 `status === 'playing'` 且无 `pending` 时推进年龄，执行被动成长、成就检测，再进入职业选择、事件选择或死亡结算。
- 选择事件：`resolvePrompt` 根据选择修改属性、flags、职业或死亡原因，追加历史，清空 `pending`，保存状态。
- 职业节点：18 岁且未选择职业时生成 `career` prompt，选择后写入 `careerId` 并应用职业入门加成。
- 死亡节点：年龄大于 100 或选择带 `endLife` 时进入 `finalizeDeath`，生成 `DeathSummary` 并写入历史。
- 转世节点：`rebirth` 仅在死亡状态生效，通过上一世属性生成 `legacyBonus` 并创建下一世。
- 语言节点：`setLocale` 切换 `GameState.locale`，`renderApp` 基于 locale 输出中英文 UI，`document.lang` 和 `document.title` 由 `mountGame` 同步。
- 持久化：`saveGame`/`loadGame` 使用 localStorage key `text-life.save.v1`。

## 图谱工具状态
- `.mcp.json` 已配置 `axon serve --watch` 和 `cgc mcp start`。
- `.cgcignore` 已排除 `.git/`、`node_modules/`、`dist/`、`build/`、缓存和虚拟环境目录。
- 已生成阶段快照：`analysis/graph-workbench/snapshots/2026-05-08-team1.md`。
- 已清理未引用模板资产：`src/counter.ts`、`src/assets/vite.svg`、`src/assets/typescript.svg`、`public/icons.svg`。
- 本轮 shell 中 `D:\Code\text-life` 不是 git 仓库，未能确认提交历史。
