import { STAT_KEYS, type Locale, type StatDelta, type StatKey, type Stats } from './types'
import { confirmAction } from '../platform/runtime'

export const SAVE_KEY = 'text-life.save.v1'

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

export function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function pickOne<T>(items: readonly T[]): T | undefined {
  return items[randInt(0, items.length - 1)]
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function createEmptyStats(): Stats {
  return {
    appearance: 0,
    intelligence: 0,
    physique: 0,
    luck: 0,
    happiness: 0,
  }
}

export function cloneStats(stats: Stats): Stats {
  return { ...stats }
}

export function normalizeStats(stats?: Partial<Stats> | null): Stats {
  const result = createEmptyStats()
  if (!stats) {
    return result
  }
  for (const key of STAT_KEYS) {
    const value = stats[key]
    if (typeof value === 'number' && Number.isFinite(value)) {
      result[key] = clamp(Math.round(value), 0, 100)
    }
  }
  return result
}

const STAT_LABELS: Record<Locale, Record<StatKey, string>> = {
  zh: {
    appearance: '颜值',
    intelligence: '智力',
    physique: '体魄',
    luck: '运气',
    happiness: '幸福',
  },
  en: {
    appearance: 'Looks',
    intelligence: 'Intellect',
    physique: 'Body',
    luck: 'Luck',
    happiness: 'Joy',
  },
}

export function formatStatDelta(delta: StatDelta, locale: Locale = 'zh') {
  const parts: string[] = []
  for (const key of STAT_KEYS) {
    const value = delta[key]
    if (typeof value === 'number' && value !== 0) {
      parts.push(`${statLabel(key, locale)}${value > 0 ? '+' : ''}${value}`)
    }
  }
  return parts.length > 0 ? parts.join(' / ') : locale === 'zh' ? '没有变化' : 'No change'
}

export function applyStatDelta(stats: Stats, delta: StatDelta) {
  for (const key of STAT_KEYS) {
    const change = delta[key]
    if (typeof change === 'number' && change !== 0) {
      stats[key] = clamp(Math.round(stats[key] + change), 0, 100)
    }
  }
}

export function statLabel(key: StatKey, locale: Locale = 'zh') {
  return STAT_LABELS[locale][key]
}

export function highestStat(stats: Stats) {
  let winner: (typeof STAT_KEYS)[number] = STAT_KEYS[0]
  let max = stats[winner]
  for (const key of STAT_KEYS) {
    if (stats[key] > max) {
      winner = key
      max = stats[key]
    }
  }
  return winner
}

export function sumStats(stats: Stats) {
  return STAT_KEYS.reduce((total, key) => total + stats[key], 0)
}

export function toJson<T>(value: T) {
  return JSON.stringify(value)
}

export function showLoadGameError(locale?: Locale) {
  const resolvedLocale = locale ?? 'zh'
  const message = resolvedLocale === 'en'
    ? 'Failed to load save data. Discard the corrupted save and start a new life? Cancel will keep the current save.'
    : '读取存档失败。是否丢弃损坏存档并开始新人生？取消将保留当前存档。'
  return confirmAction(message)
}
