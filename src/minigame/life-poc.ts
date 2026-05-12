import {
  advanceYear as coreAdvanceYear,
  createNewGame,
  getCareerName,
  getStage,
  loadGame,
  rebirth as coreRebirth,
  resetGame as coreResetGame,
  resolvePrompt,
} from '../core/game'
import { STAT_KEYS, type GameState, type StatKey } from '../core/types'
import { statLabel } from '../core/utils'
import { bindTouchButtons, createCanvasViewport, readViewportSize, resolveMiniGameApi, type Button } from './mini-adapter'

type ButtonAction = 'advance' | 'reset' | 'rebirth' | `choice:${number}`

type PocButton = Button<ButtonAction> & {
  action: ButtonAction
  x: number
  y: number
  w: number
  h: number
  label: string
  primary: boolean
}

const platformApi = resolveMiniGameApi()
const viewport = createCanvasViewport(platformApi)
const ctx = viewport.ctx
let width = viewport.width
let height = viewport.height

let state: GameState = initializeState()
let buttons: PocButton[] = []
let activeAction: ButtonAction | null = null

function initializeState() {
  const loaded = loadGame()
  return loaded && loaded !== 'blocked' ? loaded : createNewGame()
}

function color(value: string) {
  ctx.fillStyle = value
}

function stroke(value: string) {
  ctx.strokeStyle = value
}

function drawText(value: string, x: number, y: number, size: number, fill: string, weight = 400) {
  color(fill)
  ctx.font = `${weight} ${size}px sans-serif`
  ctx.fillText(value, x, y)
}

function clear() {
  color('#0f172a')
  ctx.fillRect(0, 0, width, height)
}

function roundedRect(x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + w - radius, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius)
  ctx.lineTo(x + w, y + h - radius)
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h)
  ctx.lineTo(x + radius, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
}

function wrapText(value: string, x: number, y: number, maxWidth: number, lineHeight: number, maxLines: number, fill = '#cbd5e1') {
  let line = ''
  let lineCount = 0
  for (const char of value) {
    const testLine = line + char
    if (ctx.measureText(testLine).width > maxWidth && line) {
      drawText(line, x, y + lineCount * lineHeight, 15, fill)
      line = char
      lineCount += 1
      if (lineCount >= maxLines) return
    } else {
      line = testLine
    }
  }
  if (line && lineCount < maxLines) {
    drawText(line, x, y + lineCount * lineHeight, 15, fill)
  }
}

function statColor(key: StatKey) {
  if (key === 'happiness') return '#facc15'
  if (key === 'physique') return '#fb7185'
  if (key === 'intelligence') return '#38bdf8'
  if (key === 'appearance') return '#c084fc'
  return '#22c55e'
}

function drawStats() {
  STAT_KEYS.forEach((key, index) => {
    const y = 196 + index * 34
    drawText(statLabel(key, state.locale), 28, y, 14, '#94a3b8')
    color('#1e293b')
    ctx.fillRect(94, y - 12, width - 142, 12)
    color(statColor(key))
    ctx.fillRect(94, y - 12, (width - 142) * state.stats[key] / 100, 12)
    drawText(String(state.stats[key]), width - 38, y, 13, '#e2e8f0')
  })
}

function drawButton(button: PocButton) {
  color(activeAction === button.action ? '#7dd3fc' : button.primary ? '#22c55e' : '#1e293b')
  stroke(button.primary ? '#86efac' : '#475569')
  ctx.lineWidth = 1
  ctx.beginPath()
  roundedRect(button.x, button.y, button.w, button.h, 10)
  ctx.fill()
  ctx.stroke()
  ctx.textAlign = 'center'
  drawText(button.label, button.x + button.w / 2, button.y + button.h / 2 + 6, 15, button.primary ? '#052e16' : '#e2e8f0', 700)
  ctx.textAlign = 'left'
}

function pushButton(action: ButtonAction, x: number, y: number, w: number, h: number, label: string, primary = false) {
  buttons.push({ action, x, y, w, h, label, primary })
}

function drawPrompt() {
  const prompt = state.pending
  if (!prompt) return
  const title = state.locale === 'en' ? prompt.titleEn ?? prompt.title : prompt.title
  const body = state.locale === 'en' ? prompt.textEn ?? prompt.text : prompt.text
  drawText(title, 28, 402, 18, '#f8fafc', 700)
  wrapText(body, 28, 432, width - 56, 20, 3)
  const choices = prompt.choices.slice(0, 3)
  choices.forEach((choice, index) => {
    const label = state.locale === 'en' ? choice.labelEn ?? choice.label : choice.label
    pushButton(`choice:${index}`, 28, height - 224 + index * 52, width - 56, 44, label, index === 0)
  })
}

function drawHistory() {
  const history = state.history.slice(-3).reverse()
  drawText(state.locale === 'en' ? 'Recent' : '最近记录', 28, 402, 18, '#f8fafc', 700)
  history.forEach((entry, index) => {
    const text = state.locale === 'en' ? entry.textEn ?? entry.text : entry.text
    wrapText(text, 28, 436 + index * 46, width - 56, 20, 2)
  })
}

function drawDeath() {
  const death = state.death
  if (!death) return
  drawText(state.locale === 'en' ? 'Life Summary' : '人生结算', 28, 402, 18, '#f8fafc', 700)
  drawText(`${state.locale === 'en' ? 'Score' : '评分'} ${death.score}`, 28, 438, 24, '#facc15', 800)
  drawText(`${state.locale === 'en' ? 'Rank' : '评级'} ${state.locale === 'en' ? death.rank : death.rank}`, 28, 474, 16, '#e2e8f0', 700)
  wrapText(state.locale === 'en' ? death.cause : `原因：${death.cause}`, 28, 508, width - 56, 20, 2)
}

function drawActions() {
  if (state.status === 'prompt' && state.pending) {
    drawPrompt()
    return
  }
  if (state.status === 'death') {
    drawDeath()
    pushButton('rebirth', 28, height - 86, width - 168, 48, state.locale === 'en' ? 'Rebirth' : '转世', true)
    pushButton('reset', width - 124, height - 82, 96, 40, state.locale === 'en' ? 'New' : '重开')
    return
  }
  drawHistory()
  pushButton('advance', 28, height - 86, width - 168, 48, state.locale === 'en' ? 'Advance Year' : '度过一年', true)
  pushButton('reset', width - 124, height - 82, 96, 40, state.locale === 'en' ? 'New' : '重开')
}

function draw() {
  const size = readViewportSize(platformApi, viewport)
  width = size.width
  height = size.height
  buttons = []
  clear()
  drawText(state.locale === 'en' ? 'Text Life' : '文字人生', 28, 54, 28, '#f8fafc', 800)
  drawText('core-backed mini PoC', 28, 82, 14, '#7dd3fc')
  drawText(`${state.locale === 'en' ? 'Generation' : '第'} ${state.generation} ${state.locale === 'en' ? '' : '世'}`, 28, 124, 16, '#cbd5e1')
  drawText(`${state.age} ${state.locale === 'en' ? 'yrs' : '岁'}`, 28, 164, 42, '#facc15', 800)
  drawText(getStage(state.age, state.locale), width - 112, 124, 15, '#94a3b8', 700)
  drawText(getCareerName(state.careerId, state.locale), width - 132, 160, 15, '#86efac', 700)
  drawStats()
  drawActions()
  buttons.forEach(drawButton)
}

function perform(action: ButtonAction) {
  if (action === 'advance') {
    state = coreAdvanceYear(state)
  } else if (action === 'reset') {
    state = coreResetGame(state.locale)
  } else if (action === 'rebirth') {
    state = coreRebirth(state)
  } else if (action.startsWith('choice:')) {
    state = resolvePrompt(state, Number(action.split(':')[1]))
  }
  draw()
}

bindTouchButtons(platformApi, {
  currentButtons: () => buttons,
  setActiveAction: (action) => {
    activeAction = action
  },
  getActiveAction: () => activeAction,
  redraw: draw,
  perform,
})
platformApi.onShow(() => draw())
platformApi.onHide(() => {
  // Core actions persist on mutation; redraw keeps the lifecycle hook observable in devtools.
  draw()
})

draw()
