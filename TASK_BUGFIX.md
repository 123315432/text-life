# text-life Bug修复任务

## 项目信息
- D:/Code/text-life, TypeScript+Vite
- 完成后: `npx tsc --noEmit` 零错误 + `npx vite build` 通过

## HIGH

### 1. innerHTML未转义 (self-XSS)
**位置**: app.ts:154, render.ts:383/384/460/461/603/612/613
**修复**: 所有从状态/存档来的字符串经escapeHtml后再插入innerHTML。如果没有escapeHtml函数，新增一个:
```typescript
function escapeHtml(s: string): string {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
}
```

### 2. 存档嵌套结构不校验
**位置**: game.ts:518-526
**修复**: loadGame/hydrate对pending/death/history做结构校验，不合法的字段重建为默认值。

## MEDIUM

### 3. 损坏存档静默覆盖
**位置**: app.ts:149, 175
**问题**: 用户点"取消"保留原存档，但mountGame创建新游戏后自动保存会覆盖。
**修复**: blocked状态下不进入可自动保存的流程，用只读模式或等用户明确确认。

### 4. epic事件不可达
**位置**: game.ts:290
**问题**: epic稀有度事件在常规池中极度低权重，实际上不会出现。
**修复**: 给epic事件单独roll机会，比如每年5%概率触发epic事件池。

### 5. 职业加成无递减
**位置**: game.ts:328-330
**问题**: 每年职业bonus累加，属性总是满。
**修复**: 加递减收益，如 `bonus * Math.max(0.2, 1 - age * 0.01)` 或设上限。

### 6. localStorage无异常保护
**位置**: game.ts:491, 557, 561
**修复**: 封装storage访问，try/catch捕获SecurityError/QuotaExceededError，失败降级到内存。

### 7. CAUSE_LABELS翻译不全
**位置**: translations.ts:56-60
**修复**: 覆盖所有死因类型的英文翻译。

## LOW

### 8. showLoadGameError中文硬编码
**位置**: utils.ts:106
**修复**: 用i18n/locale判断显示对应语言。

### 9. revokeObjectURL时序
**位置**: app.ts:141-143
**修复**: `setTimeout(() => URL.revokeObjectURL(url), 100)`

### 10. 死亡检查在yearly事件前
**位置**: game.ts:568-571
**修复**: 调换顺序，先给yearly事件再检查死亡。

### 11. history无限增长
**位置**: game.ts:611
**修复**: 限制history数组长度，如保留最近50条。

### 12. talent字段中文硬编码
**位置**: game.ts:444
**修复**: talent也加英文映射。

### 13. pickOne类型不安全
**位置**: utils.ts:13-15
**修复**: 返回类型改为 `T | undefined`，调用方处理undefined。

## 约束
- 不破坏现有功能
- npx tsc --noEmit + npx vite build 零错误
