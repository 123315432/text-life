import {
  clearSave,
  createNewGame,
  advanceYear,
  loadGame,
  rebirth,
  resetGame,
  resolvePrompt,
  saveGame,
  selectChallenge,
  setLocale,
} from '../core/game'
import { localizeCause, localizeRank } from '../data/translations'
import { playDeath, playRebirth, playYearAdvance } from '../audio/sfx'
import { STAT_KEYS, type GameState, type Stats } from '../core/types'
import { statLabel } from '../core/utils'
import { h5CommercialBreak, h5GameplayStart, h5GameplayStop } from '../platform/h5-platform'
import { renderApp } from './render'

const SHARE_COPY = {
  zh: {
    gameName: '文字人生',
    personName: (value: number) => `第 ${value} 世的你`,
    rank: '评级',
    score: '评分',
    age: '终年',
    ageUnit: '岁',
    achievements: (value: number) => `成就 ${value} 项`,
    stats: '五维属性',
    cause: '死因',
    summary: '人生摘记',
  },
  en: {
    gameName: 'Text Life',
    personName: (value: number) => `Generation ${value} You`,
    rank: 'Rank',
    score: 'Score',
    age: 'Age',
    ageUnit: '',
    achievements: (value: number) => `${value} Achievements`,
    stats: 'Stats',
    cause: 'Cause',
    summary: 'Life Note',
  },
}

function downloadShareImage(state: GameState) {
  if (state.status !== 'death' || !state.death) {
    return
  }
  const copy = SHARE_COPY[state.locale]
  const summary = state.death
  const stats = summary.stats
  const achievementCount = summary.achievements.length
  const rank = localizeRank(summary.rank, state.locale)
  const cause = localizeCause(summary.cause, state.locale)
  const latest = [...state.history].reverse().find((entry) => entry.promptId !== 'death')
  const latestText = latest
    ? state.locale === 'zh'
      ? latest.title
      : latest.titleEn ?? latest.title
    : copy.gameName
  const canvas = document.createElement('canvas')
  const scale = window.devicePixelRatio || 1
  const width = 800
  const height = 520
  canvas.width = width * scale
  canvas.height = height * scale
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return
  }
  ctx.scale(scale, scale)
  const background = ctx.createLinearGradient(0, 0, width, height)
  background.addColorStop(0, '#fff7ed')
  background.addColorStop(0.52, '#e8f6f2')
  background.addColorStop(1, '#f3dfce')
  ctx.fillStyle = background
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = 'rgba(255, 255, 255, 0.64)'
  ctx.fillRect(32, 32, 736, 456)
  ctx.strokeStyle = 'rgba(122, 76, 52, 0.22)'
  ctx.lineWidth = 2
  ctx.strokeRect(32, 32, 736, 456)

  ctx.fillStyle = '#224249'
  ctx.font = '700 44px system-ui, sans-serif'
  ctx.fillText(copy.personName(state.generation), 64, 104)
  ctx.font = '700 24px system-ui, sans-serif'
  ctx.fillStyle = '#c85f39'
  ctx.fillText(copy.gameName, 64, 148)

  ctx.fillStyle = '#224249'
  ctx.font = '700 68px system-ui, sans-serif'
  ctx.fillText(rank, 520, 116)
  ctx.font = '20px system-ui, sans-serif'
  ctx.fillStyle = '#7c5f4b'
  ctx.fillText(copy.rank, 524, 150)

  ctx.font = '700 20px system-ui, sans-serif'
  ctx.fillStyle = '#224249'
  ctx.fillText(`${copy.score} ${summary.score}`, 64, 206)
  ctx.fillText(`${copy.age} ${summary.age}${copy.ageUnit}`, 224, 206)
  ctx.fillText(copy.achievements(achievementCount), 384, 206)

  ctx.fillStyle = '#7c5f4b'
  ctx.font = '16px system-ui, sans-serif'
  ctx.fillText(`${copy.cause}: ${cause}`, 64, 242)

  ctx.fillStyle = '#224249'
  ctx.font = '700 18px system-ui, sans-serif'
  ctx.fillText(copy.stats, 64, 288)

  let y = 326
  for (const key of STAT_KEYS) {
    const value = stats[key]
    ctx.font = '700 18px system-ui, sans-serif'
    ctx.fillStyle = '#224249'
    ctx.fillText(statLabel(key, state.locale), 64, y)
    ctx.fillText(String(value), 690, y)
    ctx.fillStyle = 'rgba(34, 66, 73, 0.12)'
    ctx.fillRect(180, y - 16, 480, 16)
    const bar = ctx.createLinearGradient(180, 0, 660, 0)
    bar.addColorStop(0, '#1f6f78')
    bar.addColorStop(0.55, '#2f9c95')
    bar.addColorStop(1, '#ef9f61')
    ctx.fillStyle = bar
    ctx.fillRect(180, y - 16, Math.max(4, value * 4.8), 16)
    y += 34
  }

  ctx.fillStyle = '#7c5f4b'
  ctx.font = '16px system-ui, sans-serif'
  ctx.fillText(`${copy.summary}: ${latestText}`, 64, 468)
  ctx.fillText(copy.gameName, 620, 468)

  canvas.toBlob((blob) => {
    if (!blob) {
      return
    }
    const link = document.createElement('a')
    link.download = `text-life-summary-${state.generation}-${summary.age}.png`
    link.href = URL.createObjectURL(blob)
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 100)
  }, 'image/png')
}

function copyStats(stats: Stats): Stats {
  return { ...stats }
}

function animateStatBars(root: HTMLElement, previous: Stats, next: Stats) {
  const fills: HTMLElement[] = []
  for (const key of STAT_KEYS) {
    const fill = root.querySelector<HTMLElement>(`.stat-bar[data-stat-key="${key}"] i`)
    if (!fill) {
      continue
    }
    fill.style.width = `${previous[key]}%`
    fills.push(fill)
  }
  void root.offsetWidth
  requestAnimationFrame(() => {
    for (const fill of fills) {
      const key = fill.closest<HTMLElement>('.stat-bar')?.dataset.statKey as keyof Stats | undefined
      if (!key) {
        continue
      }
      fill.style.width = `${next[key]}%`
    }
  })
}

function animateStats(root: HTMLElement, previous: Stats, next: Stats) {
  animateStatBars(root, previous, next)
  showStatDeltas(root, previous, next)
}

function showStatDeltas(root: HTMLElement, previous: Stats, next: Stats) {
  for (const key of STAT_KEYS) {
    const delta = next[key] - previous[key]
    if (delta === 0) {
      continue
    }
    const bar = root.querySelector<HTMLElement>(`.stat-bar[data-stat-key="${key}"]`)
    const row = bar?.closest<HTMLElement>('.stat-row')
    if (!row) {
      continue
    }
    const badge = document.createElement('span')
    badge.className = `stat-delta ${delta > 0 ? 'positive' : 'negative'}`
    badge.textContent = `${delta > 0 ? '+' : ''}${delta}`
    row.appendChild(badge)
    setTimeout(() => badge.remove(), 800)
  }
}

export function mountGame(root: HTMLElement) {
  const loaded = loadGame()
  let saveBlocked = loaded === 'blocked'
  let state: GameState = loaded === 'blocked' ? createNewGame(1, undefined, 'zh', false) : loaded ?? createNewGame()

  const render = () => {
    document.documentElement.lang = state.locale === 'zh' ? 'zh-CN' : 'en'
    document.title = state.locale === 'zh' ? '文字人生 · 人生模拟' : 'Text Life · Life Simulator'
    root.innerHTML = renderApp(state)
  }

  const sync = (next: GameState, previousStatus = state.status) => {
    const stoppedByDeath = previousStatus !== 'death' && next.status === 'death'
    state = next
    saveGame(state)
    render()
    if (stoppedByDeath) {
      h5GameplayStop()
    }
  }

  root.addEventListener('click', async (event) => {
    const target = event.target as HTMLElement | null
    const button = target?.closest<HTMLButtonElement>('[data-action]')
    if (!button) {
      return
    }
    const action = button.dataset.action
    if (saveBlocked) {
      if (action === 'load') {
        const next = loadGame()
        if (next && next !== 'blocked') {
          saveBlocked = false
          sync(next)
        } else if (next === null) {
          saveBlocked = false
          sync(createNewGame(1, undefined, state.locale))
        }
        return
      }
      if (action === 'reset') {
        clearSave()
        saveBlocked = false
        sync(resetGame(state.locale))
        return
      }
      if (action === 'locale') {
        state = { ...state, locale: state.locale === 'zh' ? 'en' : 'zh' }
        render()
      }
      return
    }
    if (action === 'advance') {
      if (state.status === 'death') {
        playRebirth()
        await h5CommercialBreak()
        sync(rebirth(state))
        return
      }
      h5GameplayStart()
      const previousStatus = state.status
      const previousStats = copyStats(state.stats)
      playYearAdvance()
      const next = advanceYear(state)
      const nextStats = copyStats(next.stats)
      const becameDeath = next.status === 'death'
      sync(next, previousStatus)
      animateStats(root, previousStats, nextStats)
      if (becameDeath) {
        playDeath()
      }
      return
    }
    if (action === 'choice') {
      const index = Number(button.dataset.index)
      if (Number.isFinite(index)) {
        h5GameplayStart()
        const previousStatus = state.status
        const previousStats = copyStats(state.stats)
        const next = resolvePrompt(state, index)
        const nextStats = copyStats(next.stats)
        sync(next, previousStatus)
        animateStats(root, previousStats, nextStats)
        if (previousStatus !== 'death' && next.status === 'death') {
          playDeath()
        }
      }
      return
    }
    if (action === 'rebirth') {
      playRebirth()
      await h5CommercialBreak()
      sync(rebirth(state))
      return
    }
    if (action === 'save') {
      saveGame(state)
      return
    }
    if (action === 'load') {
      const next = loadGame()
      if (next && next !== 'blocked') {
        sync(next)
      }
      return
    }
    if (action === 'share') {
      downloadShareImage(state)
      return
    }
    if (action === 'reset') {
      clearSave()
      await h5CommercialBreak()
      sync(resetGame(state.locale))
      return
    }
    if (action === 'challenge') {
      sync(selectChallenge(state, button.dataset.challengeId || null))
      return
    }
    if (action === 'locale') {
      sync(setLocale(state, state.locale === 'zh' ? 'en' : 'zh'))
    }
  })

  render()
}
