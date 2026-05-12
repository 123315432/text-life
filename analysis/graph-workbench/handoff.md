# Handoff

## current focus
- team1 已完成项目通读、图谱补全、翻译、明确 bug 修复、UI 和玩法收口；最终验证已通过。

## confirmed facts
- 项目是 Vite + TypeScript 单页应用，运行入口是 `index.html` -> `src/main.ts` -> `src/ui/app.ts`。
- `src/ui/app.ts` 监听 `[data-action]` 点击，分发 `advance`、`choice`、`rebirth`、`save`、`load`、`reset`。
- `src/core/game.ts` 是核心状态机，负责创建新人生、推进年份、处理 prompt、死亡结算、转世、重置和 localStorage 存档。
- `src/core/utils.ts` 定义存档 key：`text-life.save.v1`。
- `src/data/careers.ts`、`src/data/achievements.ts`、`src/data/events.ts` 分别提供职业、成就、事件数据；本轮确认数量为 8、14、43。
- `src/data/translations.ts` 是中英文翻译中心，`src/ui/render.ts` 和 `src/core/game.ts` 都会读取它。
- 英文 prompt 正文由 `localizeEventText` 生成，避免英文界面事件正文残留中文。
- 死亡结算、转世、重开和旧存档历史已按当前 locale 回退显示。
- UI 侧已增加成就架，成就从死亡后才可见改为局内持续反馈。
- 当前视觉主题已经是暖色系，入口 `index.html` 的 `theme-color` 为 `#f1ddcc`，`public/favicon.svg` 也是暖色渐变。
- `.mcp.json` 存在 Axon 和 CodeGraphContext MCP 配置；`.cgcignore` 已排除依赖、构建和缓存目录。
- `npm run build` 已通过。
- 翻译结构校验通过：43 个事件均有英文标题/正文/选项翻译，选项数量无错配；8 个职业和 14 个成就均有英文名称/描述。
- Playwright 冒烟通过：桌面 1366x900 与移动 390x844 均可中英文切换、推进一年、生成非空截图；英文运行时正文无非预期中文残留。
- 当前预览地址为 `http://127.0.0.1:4196/`，只保留一个 text-life preview 进程。
- 外部参考已纳入本轮判断：Microsoft localization 指南强调可翻译内容隔离和完整交付面；Google Android accessibility 指南给出 48dp 触控目标；Unity Learn 将目标、规则、挑战、反馈和核心循环作为玩法设计基础。
- 未引用模板资产已删除：`src/counter.ts`、`src/assets/vite.svg`、`src/assets/typescript.svg`、`public/icons.svg`；`src/assets/hero.png` 当前未接入但暂保留。

## open edges
- 已生成 `analysis/graph-workbench/snapshots/2026-05-08-team1.md` 阶段快照；后续架构大改时再刷新。
- `src/assets/hero.png` 当前未引用，后续若不做视觉资产接入可删除。
- 当前目录不是 git 仓库，无法确认提交历史、owner 或 blame。

## next action
- 后续成员先读 `analysis/graph-workbench/inventory.md` 和 `graph-state.json`，按已确认依赖边进入对应模块。
- 若继续做运行逻辑任务，优先从 `src/ui/app.ts` 的 action 分发和 `src/core/game.ts` 的状态函数开始。
- 若继续做视觉任务，优先从 `src/style.css`、`index.html` 和 `public/favicon.svg` 开始。
- 若继续做翻译任务，优先检查 `src/data/translations.ts` 的 `EVENT_TRANSLATIONS` 与 `src/data/events.ts` 的 `EVENT_POOL` 是否一一对应。
- 若继续做玩法任务，优先保持“年度事件 -> 选择 -> 属性/flag反馈 -> 成就架”的核心循环闭合。
