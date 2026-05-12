# Questions

- [x] 主入口在哪里？已确认：`index.html` -> `/src/main.ts` -> `mountGame(root)`。
- [x] 哪些模块掌控状态变更？已确认：`src/ui/app.ts` 负责用户动作分发和当前 state 持有，`src/core/game.ts` 负责核心状态变更和存档读写。
- [x] 哪些关系目前只是推测，还没证实？本轮只写入了从本地文件直接确认的 import、脚本、DOM action 和 localStorage 关系。
- [x] 游戏翻译入口在哪里？已确认：`src/data/translations.ts` 是翻译中心，`src/core/game.ts` 生成 prompt/history 英文字段，`src/ui/render.ts` 渲染当前 locale。
- [x] UI/玩法本轮主要改了什么？已确认：语言切换、成就架、死亡/转世/自然死亡修复、旧存档英文回退和暖色游戏面板样式。
- [x] 是否需要刷新 `analysis/graph-workbench/snapshots/` 的图谱导出？已生成 `2026-05-08-team1.md` 阶段快照。
- [x] `public/icons.svg`、`src/counter.ts`、`src/assets/vite.svg`、`src/assets/typescript.svg` 是保留资产还是模板残留？已确认无运行引用并删除；`src/assets/hero.png` 未引用但不像 Vite 默认模板，暂保留。
- [ ] 后续是否需要提交历史、owner 或 blame 信息？本轮 shell 中 `D:\Code\text-life` 不是 git 仓库，无法确认这些事实。
