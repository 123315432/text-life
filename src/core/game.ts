import { ACHIEVEMENTS } from '../data/achievements'
import { CAREERS } from '../data/careers'
import { getChallengeById, getChallengeProgress, getSettlementBadgeIds } from '../data/challenges'
import { EVENT_POOL } from '../data/events'
import {
  localizeBirthplace,
  localizeCause,
  localizeEventTitle,
  localizeEventChoice,
  localizeEventText,
  localizeFamily,
  localizeRank,
  localizeStage,
  localizeTalent,
  statTypeFromKey,
} from '../data/translations'
import {
  STAT_KEYS,
  type CareerDef,
  type DeathSummary,
  type EventRarity,
  type GameState,
  type HistoryEntry,
  type LifeStage,
  type Locale,
  type Prompt,
  type PromptChoice,
  type StatDelta,
  type Stats,
} from './types'
import {
  SAVE_KEY,
  applyStatDelta,
  clamp,
  cloneStats,
  createEmptyStats,
  formatStatDelta,
  highestStat,
  normalizeStats,
  pickOne,
  randInt,
  showLoadGameError,
  sumStats,
  toJson,
} from './utils'
import { readTextStorage, removeTextStorage, writeTextStorage } from '../platform/runtime'

const BIRTHPLACES = ['滨海小城', '山城巷口', '北方老街', '江南雨镇', '边境小镇', '高原村落']
const FAMILIES = ['温和普通家庭', '忙碌双职工家庭', '热闹大家庭', '漂泊型家庭', '书香家庭', '务实工薪家庭']
const LEGACY_FACTOR = 0.18
const EVENT_RARITY_WEIGHT: Record<EventRarity, number> = {
  common: 1,
  rare: 0.45,
  epic: 0.16,
  legendary: 0.05,
}
const LEGENDARY_EVENT_CHANCE = 0.005
const EPIC_EVENT_CHANCE = 0.05
const RARE_EVENT_CHANCE = 0.05
const HISTORY_LIMIT = 50
const LIFE_STAGES: LifeStage[] = ['childhood', 'teen', 'young', 'middle', 'elder']

let memorySave: string | null = null

export type LoadGameResult = GameState | null | 'blocked'

function readSave() {
  return readTextStorage(SAVE_KEY) ?? memorySave
}

function writeSave(raw: string) {
  memorySave = raw
  writeTextStorage(SAVE_KEY, raw)
}

function removeSave() {
  memorySave = null
  removeTextStorage(SAVE_KEY)
}

function stageOf(age: number): LifeStage {
  if (age <= 12) return 'childhood'
  if (age <= 17) return 'teen'
  if (age <= 35) return 'young'
  if (age <= 59) return 'middle'
  return 'elder'
}

function stageLabel(stage: LifeStage, locale: Locale = 'zh') {
  return localizeStage(stage, locale)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isLifeStage(value: unknown): value is LifeStage {
  return typeof value === 'string' && LIFE_STAGES.includes(value as LifeStage)
}

function numberOr(value: unknown, fallback: number) {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function stringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

function hydrateChallengeId(value: unknown) {
  return typeof value === 'string' ? getChallengeById(value)?.id ?? null : null
}

function hasChallengeStartHistory(history: HistoryEntry[]) {
  return history.some((entry) => entry.promptId === 'fate-challenge')
}

function hydrateChallengeApplied(value: unknown, age: number, status: GameState['status'], history: HistoryEntry[]) {
  return value === true || age > 0 || status !== 'playing' || hasChallengeStartHistory(history)
}

function hydrateChallengeChoiceCount(value: unknown, history: HistoryEntry[], challengeApplied: boolean) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.max(0, Math.round(value))
  }
  if (!challengeApplied) {
    return 0
  }
  const startIndex = history.map((entry) => entry.promptId).lastIndexOf('fate-challenge')
  if (startIndex < 0) {
    return 0
  }
  return history
    .slice(startIndex + 1)
    .filter((entry) => !['birth', 'death', 'rebirth', 'fate-challenge'].includes(entry.promptId))
    .length
}

function hydrateChallengeAchievementBaseline(value: unknown, achievements: string[], challengeApplied: boolean) {
  if (!challengeApplied) {
    return 0
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    return clamp(Math.round(value), 0, achievements.length)
  }
  return achievements.length
}

function hydrateStatDelta(value: unknown): StatDelta {
  const delta: StatDelta = {}
  if (!isRecord(value)) {
    return delta
  }
  for (const key of STAT_KEYS) {
    const change = value[key]
    if (typeof change === 'number' && Number.isFinite(change)) {
      delta[key] = Math.round(change)
    }
  }
  return delta
}

function hydratePromptChoice(value: unknown): PromptChoice | null {
  if (!isRecord(value) || typeof value.label !== 'string' || typeof value.hint !== 'string') {
    return null
  }
  const choice: PromptChoice = {
    label: value.label,
    hint: value.hint,
    effects: hydrateStatDelta(value.effects),
  }
  if (typeof value.labelEn === 'string') choice.labelEn = value.labelEn
  if (typeof value.hintEn === 'string') choice.hintEn = value.hintEn
  const addFlags = stringArray(value.addFlags)
  if (addFlags.length > 0) choice.addFlags = addFlags
  const removeFlags = stringArray(value.removeFlags)
  if (removeFlags.length > 0) choice.removeFlags = removeFlags
  if (typeof value.endLife === 'string') choice.endLife = value.endLife
  if (typeof value.careerId === 'string') choice.careerId = value.careerId
  return choice
}

function hydratePrompt(value: unknown): Prompt | null {
  if (!isRecord(value) || (value.kind !== 'event' && value.kind !== 'career') || !isLifeStage(value.stage)) {
    return null
  }
  const choices = Array.isArray(value.choices)
    ? value.choices.map(hydratePromptChoice).filter((choice): choice is PromptChoice => choice !== null)
    : []
  if (choices.length === 0) {
    return null
  }
  const prompt: Prompt = {
    kind: value.kind,
    id: typeof value.id === 'string' ? value.id : 'loaded-prompt',
    title: typeof value.title === 'string' ? value.title : '事件',
    text: typeof value.text === 'string' ? value.text : '',
    stage: value.stage,
    source: typeof value.source === 'string' ? value.source : 'loaded',
    tags: stringArray(value.tags),
    choices,
  }
  if (typeof value.titleEn === 'string') prompt.titleEn = value.titleEn
  if (typeof value.textEn === 'string') prompt.textEn = value.textEn
  return prompt
}

function hydrateHistoryEntry(value: unknown): HistoryEntry | null {
  if (!isRecord(value)) {
    return null
  }
  const age = Math.max(0, Math.round(numberOr(value.age, 0)))
  const entry: HistoryEntry = {
    age,
    stage: isLifeStage(value.stage) ? value.stage : stageOf(age),
    promptId: typeof value.promptId === 'string' ? value.promptId : 'loaded-history',
    title: typeof value.title === 'string' ? value.title : '记录',
    text: typeof value.text === 'string' ? value.text : '',
    deltaText: typeof value.deltaText === 'string' ? value.deltaText : '没有变化',
  }
  if (typeof value.titleEn === 'string') entry.titleEn = value.titleEn
  if (typeof value.textEn === 'string') entry.textEn = value.textEn
  if (typeof value.choice === 'string') entry.choice = value.choice
  if (typeof value.choiceEn === 'string') entry.choiceEn = value.choiceEn
  if (typeof value.deltaTextEn === 'string') entry.deltaTextEn = value.deltaTextEn
  return entry
}

function hydrateHistory(value: unknown) {
  return Array.isArray(value)
    ? value.map(hydrateHistoryEntry).filter((entry): entry is HistoryEntry => entry !== null).slice(-HISTORY_LIMIT)
    : []
}

function hydrateDeath(value: unknown): DeathSummary | null {
  if (!isRecord(value)) {
    return null
  }
  const score = Math.round(numberOr(value.score, 0))
  const challengeId = hydrateChallengeId(value.challengeId)
  const challenge = getChallengeById(challengeId)
  const challengeTotalGoals = Math.max(0, Math.round(numberOr(value.challengeTotalGoals, challenge?.goals.length ?? 0)))
  const challengeCompletedGoals = clamp(
    Math.round(numberOr(value.challengeCompletedGoals, 0)),
    0,
    challengeTotalGoals,
  )
  return {
    cause: typeof value.cause === 'string' ? value.cause : '命运终止',
    score,
    rank: typeof value.rank === 'string' ? value.rank : rankFromScore(score),
    achievements: stringArray(value.achievements),
    careerName: typeof value.careerName === 'string' ? value.careerName : '未选择',
    careerNameEn: typeof value.careerNameEn === 'string' ? value.careerNameEn : 'Not chosen',
    age: Math.max(0, Math.round(numberOr(value.age, 0))),
    stats: normalizeStats(isRecord(value.stats) ? value.stats as Partial<Stats> : null),
    legacyBonus: normalizeStats(isRecord(value.legacyBonus) ? value.legacyBonus as Partial<Stats> : null),
    challengeId,
    challengeName: typeof value.challengeName === 'string' ? value.challengeName : challenge?.name ?? '自由人生',
    challengeNameEn: typeof value.challengeNameEn === 'string' ? value.challengeNameEn : challenge?.nameEn ?? 'Free Life',
    challengeBadge: typeof value.challengeBadge === 'string' ? value.challengeBadge : challenge?.badge ?? '自由人生',
    challengeBadgeEn: typeof value.challengeBadgeEn === 'string' ? value.challengeBadgeEn : challenge?.badgeEn ?? 'Free Life',
    challengeCompletedGoals,
    challengeTotalGoals,
    challengeCompletion: clamp(Math.round(numberOr(value.challengeCompletion, 0)), 0, 100),
    badges: stringArray(value.badges),
  }
}

function syncDeathChallengeSummary(state: GameState, death: DeathSummary) {
  const challengeProgress = getChallengeProgress(state)
  death.challengeId = challengeProgress?.challenge.id ?? null
  death.challengeName = challengeProgress?.challenge.name ?? '自由人生'
  death.challengeNameEn = challengeProgress?.challenge.nameEn ?? 'Free Life'
  death.challengeBadge = challengeProgress?.challenge.badge ?? ''
  death.challengeBadgeEn = challengeProgress?.challenge.badgeEn ?? ''
  death.challengeCompletedGoals = challengeProgress?.completed ?? 0
  death.challengeTotalGoals = challengeProgress?.total ?? 0
  death.challengeCompletion = challengeProgress?.completion ?? 0
  death.badges = getSettlementBadgeIds(state, death)
  return death
}

function limitHistory(entries: HistoryEntry[]) {
  return entries.slice(-HISTORY_LIMIT)
}

function createBaseStats(legacyBonus: Stats) {
  const stats = createEmptyStats()
  for (const key of STAT_KEYS) {
    const roll = randInt(28, 64)
    stats[key] = clamp(roll + legacyBonus[key], 0, 100)
  }
  const dominant = highestStat(stats)
  stats[dominant] = clamp(stats[dominant] + randInt(3, 8), 0, 100)
  return stats
}

function createBirthText(state: Pick<GameState, 'birthplace' | 'family' | 'talent' | 'legacyBonus'>, locale: Locale = 'zh') {
  if (locale === 'en') {
    const legacyText = sumStats(state.legacyBonus) > 0 ? 'You are born with echoes from a past life.' : 'You arrive with a clean first page.'
    return `Born in ${localizeBirthplace(state.birthplace, 'en')}, into a ${localizeFamily(state.family, 'en')}. ${legacyText} Your talent leans toward ${localizeTalent(state.talent, 'en')}.`
  }
  const legacyText = sumStats(state.legacyBonus) > 0 ? '你带着前世残响出生。' : '你干干净净地来到这里。'
  return `出生在${state.birthplace}，来自${state.family}。${legacyText} 天赋更偏向${state.talent}。`
}

function createHistoryEntry(
  age: number,
  stage: LifeStage,
  promptId: string,
  title: string,
  text: string,
  choice?: string,
  deltaText = '没有变化',
  titleEn?: string,
  textEn?: string,
  choiceEn?: string,
  deltaTextEn = 'No change',
): HistoryEntry {
  return {
    age,
    stage,
    promptId,
    title,
    titleEn,
    text,
    textEn,
    choice,
    choiceEn,
    deltaText,
    deltaTextEn,
  }
}

function listCareers(): CareerDef[] {
  return CAREERS
}

function uniqueFlags(flags: string[]) {
  return [...new Set(flags)]
}

function careerById(careerId: string | null) {
  return listCareers().find((career) => career.id === careerId) ?? null
}

function promptFromCareer(state: GameState): Prompt {
  const choices: PromptChoice[] = listCareers().map((career) => ({
    label: career.name,
    labelEn: career.nameEn,
    hint: career.desc,
    hintEn: career.descEn,
    effects: career.entryBonus,
    addFlags: career.tags,
    careerId: career.id,
  }))

  return {
    kind: 'career',
    id: 'career-choice',
    title: '十八岁，选择职业',
    titleEn: 'Eighteen: Choose a Career',
    text: '成年不是终点，是方向盘第一次握到自己手里。',
    textEn: 'Adulthood is not the destination. It is the first time the steering wheel is truly in your hands.',
    stage: stageOf(state.age),
    source: 'milestone',
    tags: ['career'],
    choices,
  }
}

function resolveEventText(eventId: string, state: GameState, locale: Locale = 'zh') {
  const event = EVENT_POOL.find((item) => item.id === eventId)
  if (!event) {
    return locale === 'zh' ? '命运翻到新的一页。' : 'Fate turns to a new page.'
  }
  const text = event.text(state, locale)
  return locale === 'zh' ? text : event.textEn ?? localizeEventText(eventId, text, locale)
}

function promptFromEvent(eventId: string, state: GameState): Prompt {
  const event = EVENT_POOL.find((item) => item.id === eventId)
  if (!event) {
    return {
      kind: 'event',
      id: 'fallback',
      title: '平静的一年',
      titleEn: 'A Quiet Year',
      text: '这一年没有特别大的波澜。',
      textEn: 'This year passes without major waves.',
      stage: stageOf(state.age),
      source: 'random',
      tags: [],
      choices: [
        { label: '继续', labelEn: 'Continue', hint: '平稳推进。', hintEn: 'Move forward steadily.', effects: {} },
        { label: '默默记住', labelEn: 'Remember quietly', hint: '把时间收进口袋。', hintEn: 'Put this year in your pocket.', effects: {} },
      ],
    }
  }

  return {
    kind: 'event',
    id: event.id,
    title: event.title,
    titleEn: event.titleEn ?? localizeEventTitle(event.id, event.title, 'en'),
    text: resolveEventText(event.id, state),
    textEn: resolveEventText(event.id, state, 'en'),
    stage: stageOf(state.age),
    source: 'random',
    tags: event.tags,
    choices: event.choices.map((choice, index) => {
      const enChoice = localizeEventChoice(event.id, index, choice.label, choice.hint, 'en')
      return {
      label: choice.label,
      labelEn: enChoice.label,
      hint: choice.hint,
      hintEn: enChoice.hint,
      effects: choice.effects,
      addFlags: choice.addFlags,
      removeFlags: choice.removeFlags,
      endLife: choice.endLife,
      careerId: choice.careerId,
      }
    }),
  }
}

function isEventEligible(event: (typeof EVENT_POOL)[number], state: GameState) {
  if (!event.stages.includes(stageOf(state.age))) {
    return false
  }
  if (typeof event.minAge === 'number' && state.age < event.minAge) {
    return false
  }
  if (typeof event.maxAge === 'number' && state.age > event.maxAge) {
    return false
  }
  if (event.unique && state.history.some((entry) => entry.promptId === event.id)) {
    return false
  }
  const last = state.history[state.history.length - 1]
  if (last?.promptId === event.id) {
    return false
  }
  return true
}

function eventWeight(eventId: string, state: GameState) {
  const event = EVENT_POOL.find((item) => item.id === eventId)
  if (!event || !isEventEligible(event, state)) {
    return 0
  }
  let weight = event.baseWeight
  for (const tag of event.tags) {
    if (tag === 'study') weight += state.stats.intelligence / 24
    if (tag === 'sport' || tag === 'physique') weight += state.stats.physique / 24
    if (tag === 'art') weight += state.stats.appearance / 28
    if (tag === 'happiness' || tag === 'warm' || tag === 'family') weight += state.stats.happiness / 30
    if (tag === 'luck' || tag === 'risk') weight += state.stats.luck / 30
    if (state.flags.includes(tag)) weight += 2.5
    const career = careerById(state.careerId)
    if (career?.tags.includes(tag)) weight += 1.8
  }
  if (state.age >= 60) {
    weight += event.stages.includes('elder') ? 2 : 0
  }
  weight *= EVENT_RARITY_WEIGHT[event.rarity ?? 'common']
  return Math.max(0.05, weight)
}

function pickWeightedEvent(events: typeof EVENT_POOL, state: GameState) {
  const weights = events.map((event) => eventWeight(event.id, state))
  const total = weights.reduce((sum, value) => sum + value, 0)
  if (total <= 0) {
    return events[0]?.id ?? 'fallback'
  }
  let cursor = Math.random() * total
  for (let index = 0; index < events.length; index += 1) {
    cursor -= weights[index]
    if (cursor <= 0) {
      return events[index].id
    }
  }
  return events[events.length - 1]?.id ?? 'fallback'
}

function pickEventId(state: GameState) {
  const candidates = EVENT_POOL.filter((event) => isEventEligible(event, state))
  if (candidates.length === 0) {
    return 'fallback'
  }
  const legendaryCandidates = candidates.filter((event) => event.rarity === 'legendary')
  if (Math.random() < LEGENDARY_EVENT_CHANCE && legendaryCandidates.length > 0) {
    return pickWeightedEvent(legendaryCandidates, state)
  }
  const epicCandidates = candidates.filter((event) => event.rarity === 'epic')
  if (Math.random() < EPIC_EVENT_CHANCE && epicCandidates.length > 0) {
    return pickWeightedEvent(epicCandidates, state)
  }
  const rareCandidates = candidates.filter((event) => event.rarity === 'rare')
  if (Math.random() < RARE_EVENT_CHANCE && rareCandidates.length > 0) {
    return pickWeightedEvent(rareCandidates, state)
  }
  const regularCandidates = candidates.filter((event) => event.rarity !== 'rare' && event.rarity !== 'epic' && event.rarity !== 'legendary')
  return pickWeightedEvent(regularCandidates.length > 0 ? regularCandidates : candidates, state)
}

function passiveGrowth(state: GameState) {
  const career = careerById(state.careerId)
  if (state.age <= 12) {
    applyStatDelta(state.stats, {
      intelligence: randInt(0, 2),
      physique: randInt(0, 2),
      happiness: randInt(0, 2),
    })
  } else if (state.age <= 17) {
    applyStatDelta(state.stats, {
      intelligence: randInt(0, 2),
      appearance: randInt(0, 2),
      luck: randInt(-1, 1),
    })
  } else if (state.age <= 35) {
    applyStatDelta(state.stats, {
      intelligence: randInt(0, 1),
      physique: randInt(0, 1),
      happiness: randInt(-1, 1),
    })
  } else if (state.age <= 59) {
    applyStatDelta(state.stats, {
      intelligence: randInt(0, 1),
      physique: randInt(-1, 1),
      happiness: randInt(-1, 1),
      appearance: randInt(-1, 0),
    })
  } else {
    applyStatDelta(state.stats, {
      physique: randInt(-2, 0),
      appearance: randInt(-1, 0),
      happiness: randInt(-1, 1),
    })
  }
  if (career && state.age >= 18) {
    const factor = Math.max(0.2, 1 - state.age * 0.01)
    const yearlyBonus: StatDelta = {}
    for (const key of STAT_KEYS) {
      const value = career.yearlyBonus[key]
      if (typeof value === 'number') {
        yearlyBonus[key] = value * factor
      }
    }
    applyStatDelta(state.stats, yearlyBonus)
  }
}

function addFlags(flags: string[], extra?: string[]) {
  if (!extra || extra.length === 0) {
    return flags
  }
  return uniqueFlags([...flags, ...extra])
}

function removeFlags(flags: string[], removed?: string[]) {
  if (!removed || removed.length === 0) {
    return flags
  }
  return flags.filter((flag) => !removed.includes(flag))
}

function applyPromptChoice(state: GameState, choice: PromptChoice) {
  applyStatDelta(state.stats, choice.effects)
  state.flags = addFlags(state.flags, choice.addFlags)
  state.flags = removeFlags(state.flags, choice.removeFlags)
  if (choice.careerId) {
    state.careerId = choice.careerId
  }
}

function ensureAwards(state: GameState) {
  const achieved = new Set(state.achievements)
  for (const achievement of ACHIEVEMENTS) {
    if (achievement.test(state)) {
      achieved.add(achievement.id)
    }
  }
  state.achievements = [...achieved]
}

function applyChallengeStart(state: GameState) {
  if (state.challengeApplied) {
    return
  }
  state.challengeChoiceCount = 0
  state.challengeAchievementBaseline = state.achievements.length
  const challenge = getChallengeById(state.challengeId)
  if (challenge) {
    applyStatDelta(state.stats, challenge.initialEffects)
    state.flags = addFlags(state.flags, challenge.startingFlags)
    state.history.push(
      createHistoryEntry(
        state.age,
        stageOf(state.age),
        'fate-challenge',
        '命运挑战',
        `你选择以「${challenge.name}」开局，命运目标已经锁定。`,
        challenge.badge,
        formatStatDelta(challenge.initialEffects),
        'Fate Challenge',
        `You begin with "${challenge.nameEn}". Its goals are now locked in.`,
        challenge.badgeEn,
        formatStatDelta(challenge.initialEffects, 'en'),
      ),
    )
    state.history = limitHistory(state.history)
  }
  state.challengeApplied = true
}

function rankFromScore(score: number) {
  if (score >= 1200) return '传奇'
  if (score >= 900) return '耀眼'
  if (score >= 650) return '稳健'
  if (score >= 420) return '普通'
  return '平凡'
}

function summaryFromState(state: GameState, cause: string): DeathSummary {
  const career = careerById(state.careerId)
  const challengeProgress = getChallengeProgress(state)
  const score = Math.round(
    state.age * 6 +
      sumStats(state.stats) +
      state.achievements.length * 42 +
      (career ? 36 : 0),
  )
  const summary: DeathSummary = {
    cause,
    score,
    rank: rankFromScore(score),
    achievements: [...state.achievements],
    careerName: career?.name ?? '未选择',
    careerNameEn: career?.nameEn ?? 'Not chosen',
    age: state.age,
    stats: cloneStats(state.stats),
    legacyBonus: legacyFromStats(state.stats),
    challengeId: challengeProgress?.challenge.id ?? null,
    challengeName: challengeProgress?.challenge.name ?? '自由人生',
    challengeNameEn: challengeProgress?.challenge.nameEn ?? 'Free Life',
    challengeBadge: challengeProgress?.challenge.badge ?? '自由人生',
    challengeBadgeEn: challengeProgress?.challenge.badgeEn ?? 'Free Life',
    challengeCompletedGoals: challengeProgress?.completed ?? 0,
    challengeTotalGoals: challengeProgress?.total ?? 0,
    challengeCompletion: challengeProgress?.completion ?? 0,
    badges: [],
  }
  summary.badges = getSettlementBadgeIds(state, summary)
  return summary
}

function naturalCause(state: GameState) {
  if (state.age > 100) {
    return '寿终正寝'
  }
  if (state.stats.physique <= 5) {
    return '身体过载'
  }
  return '命运终止'
}

function finalizeDeath(state: GameState, cause: string) {
  ensureAwards(state)
  state.status = 'death'
  state.pending = null
  state.death = summaryFromState(state, cause)
  state.history.push(
    createHistoryEntry(
      state.age,
      stageOf(state.age),
      'death',
      '人生结算',
      `你在${state.age}岁时结束这段人生，原因是${cause}。`,
      '结算',
      `评分 ${state.death.score}，评级 ${state.death.rank}`,
      'Life Summary',
      `Your life ends at age ${state.age} because of ${localizeCause(cause, 'en')}.`,
      'Summary',
      `Score ${state.death.score}, rank ${localizeRank(state.death.rank, 'en')}`,
    ),
  )
  state.history = limitHistory(state.history)
}

function legacyFromStats(stats: Stats) {
  const bonus = createEmptyStats()
  for (const key of STAT_KEYS) {
    bonus[key] = clamp(Math.floor(stats[key] * LEGACY_FACTOR), 0, 12)
  }
  return bonus
}

function nextLife(state: GameState) {
  const bonus = legacyFromStats(state.stats)
  const generation = state.generation + 1
  return createNewGame(generation, bonus, state.locale)
}

export function createNewGame(generation = 1, legacyBonus = createEmptyStats(), locale: Locale = 'zh', persist = true): GameState {
  const stats = createBaseStats(legacyBonus)
  const dominant = highestStat(stats)
  const talent = statTypeFromKey(dominant, 'zh')
  const birthplace = pickOne(BIRTHPLACES) ?? BIRTHPLACES[0]
  const family = pickOne(FAMILIES) ?? FAMILIES[0]
  const state: GameState = {
    version: 1,
    locale,
    generation,
    age: 0,
    stats,
    legacyBonus: normalizeStats(legacyBonus),
    birthplace,
    family,
    talent,
    careerId: null,
    challengeId: null,
    challengeApplied: false,
    challengeChoiceCount: 0,
    challengeAchievementBaseline: 0,
    flags: [dominant, talent],
    history: [],
    achievements: [],
    status: 'playing',
    pending: null,
    death: null,
  }
  state.history.push(
    createHistoryEntry(
      0,
      'childhood',
      'birth',
      '诞生',
      createBirthText(state),
      '出生',
      '先天属性已生成',
      'Birth',
      createBirthText({
        ...state,
        talent: statTypeFromKey(dominant, 'en'),
      }, 'en'),
      'Born',
      'Innate stats generated',
    ),
  )
  ensureAwards(state)
  if (persist) {
    saveGame(state)
  }
  return state
}

export function loadGame(): LoadGameResult {
  const raw = readSave()
  if (!raw) {
    return null
  }
  try {
    const parsed = JSON.parse(raw) as Partial<GameState>
    const locale = parsed.locale === 'en' ? 'en' : 'zh'
    if (parsed.version !== 1) {
      if (showLoadGameError(locale)) {
        clearSave()
        return null
      }
      return 'blocked'
    }
    const stats = normalizeStats(parsed.stats)
    const age = typeof parsed.age === 'number' ? parsed.age : 0
    const fallbackTalent = statTypeFromKey(highestStat(stats), 'zh')
    let status: GameState['status'] = parsed.status === 'prompt' || parsed.status === 'death' ? parsed.status : 'playing'
    const pending = status === 'prompt' ? hydratePrompt(parsed.pending) : null
    const death = status === 'death' ? hydrateDeath(parsed.death) : null
    if (status === 'prompt' && !pending) {
      status = 'playing'
    }
    if (status === 'death' && !death) {
      status = 'playing'
    }
    const history = hydrateHistory(parsed.history)
    const achievements = Array.isArray(parsed.achievements)
      ? parsed.achievements.filter((id): id is string => typeof id === 'string')
      : []
    const challengeApplied = hydrateChallengeApplied(parsed.challengeApplied, age, status, history)
    const state: GameState = {
      version: 1,
      locale,
      generation: typeof parsed.generation === 'number' ? parsed.generation : 1,
      age,
      stats,
      legacyBonus: normalizeStats(parsed.legacyBonus),
      birthplace: typeof parsed.birthplace === 'string' ? parsed.birthplace : pickOne(BIRTHPLACES) ?? BIRTHPLACES[0],
      family: typeof parsed.family === 'string' ? parsed.family : pickOne(FAMILIES) ?? FAMILIES[0],
      talent: typeof parsed.talent === 'string' && parsed.talent !== '未知型' ? parsed.talent : fallbackTalent,
      careerId: typeof parsed.careerId === 'string' ? parsed.careerId : null,
      challengeId: hydrateChallengeId(parsed.challengeId),
      challengeApplied,
      challengeChoiceCount: hydrateChallengeChoiceCount(parsed.challengeChoiceCount, history, challengeApplied),
      challengeAchievementBaseline: hydrateChallengeAchievementBaseline(parsed.challengeAchievementBaseline, achievements, challengeApplied),
      flags: Array.isArray(parsed.flags) ? parsed.flags.filter((flag): flag is string => typeof flag === 'string') : [],
      history,
      achievements,
      status,
      pending: status === 'prompt' ? pending : null,
      death: status === 'death' ? death : null,
    }
    if (state.history.length === 0) {
      state.history.push(
        createHistoryEntry(
          0,
          'childhood',
          'birth',
          '诞生',
          createBirthText(state),
          '出生',
          '先天属性已生成',
          'Birth',
          createBirthText(state, 'en'),
          'Born',
          'Innate stats generated',
        ),
      )
    }
    state.history = limitHistory(state.history)
    ensureAwards(state)
    if (state.death) {
      syncDeathChallengeSummary(state, state.death)
    }
    return state
  } catch {
    if (showLoadGameError()) {
      clearSave()
      return null
    }
    return 'blocked'
  }
}

export function saveGame(state: GameState) {
  writeSave(toJson(state))
}

export function clearSave() {
  removeSave()
}

export function advanceYear(state: GameState) {
  if (state.status !== 'playing' || state.pending) {
    return state
  }
  applyChallengeStart(state)
  state.age += 1
  passiveGrowth(state)
  ensureAwards(state)
  if (state.age === 18 && !state.careerId) {
    state.pending = promptFromCareer(state)
    state.status = 'prompt'
    saveGame(state)
    return state
  }
  const eventId = pickEventId(state)
  state.pending = promptFromEvent(eventId, state)
  state.status = 'prompt'
  saveGame(state)
  return state
}

export function resolvePrompt(state: GameState, choiceIndex: number) {
  if (state.status !== 'prompt' || !state.pending) {
    return state
  }
  const choice = state.pending.choices[choiceIndex]
  if (!choice) {
    return state
  }
  const isCareerPrompt = state.pending.kind === 'career'
  if (isCareerPrompt) {
    const career = careerById(choice.careerId ?? null)
    if (career) {
      state.careerId = career.id
      applyStatDelta(state.stats, career.entryBonus)
      state.flags = uniqueFlags([...state.flags, ...career.tags])
    }
  } else {
    applyPromptChoice(state, choice)
  }
  const deltaText = isCareerPrompt
    ? formatStatDelta(careerById(choice.careerId ?? null)?.entryBonus ?? {})
    : formatStatDelta(choice.effects)
  state.history.push(
    createHistoryEntry(
      state.age,
      state.pending.stage,
      state.pending.id,
      state.pending.title,
      state.pending.text,
      choice.label,
      deltaText,
      state.pending.titleEn,
      state.pending.textEn,
      choice.labelEn,
      isCareerPrompt
        ? formatStatDelta(careerById(choice.careerId ?? null)?.entryBonus ?? {}, 'en')
        : formatStatDelta(choice.effects, 'en'),
    ),
  )
  state.history = limitHistory(state.history)
  if (state.challengeApplied) {
    state.challengeChoiceCount += 1
  }
  if (choice.endLife) {
    finalizeDeath(state, choice.endLife)
  } else if (state.age > 100 || state.stats.physique <= 5) {
    finalizeDeath(state, naturalCause(state))
  }
  state.pending = null
  state.status = state.death ? 'death' : 'playing'
  ensureAwards(state)
  saveGame(state)
  return state
}

export function rebirth(state: GameState) {
  if (state.status !== 'death') {
    return state
  }
  const next = nextLife(state)
  next.history.push(
    createHistoryEntry(
      next.age,
      'childhood',
      'rebirth',
      '转世',
      '旧的一生已经远去，新的一生重新开场。',
      '重开',
      `继承 ${formatStatDelta(next.legacyBonus)}`,
      'Rebirth',
      'The old life has faded. A new one opens again.',
      'Restart',
      `Inherited ${formatStatDelta(next.legacyBonus, 'en')}`,
    ),
  )
  next.history = limitHistory(next.history)
  saveGame(next)
  return next
}

export function resetGame(locale: Locale = 'zh') {
  const state = createNewGame(1, createEmptyStats(), locale)
  saveGame(state)
  return state
}

export function getCareerName(careerId: string | null, locale: Locale = 'zh') {
  const career = careerById(careerId)
  if (!career) {
    return locale === 'zh' ? '未选择' : 'Not chosen'
  }
  return locale === 'zh' ? career.name : career.nameEn
}

export function getStage(age: number, locale: Locale = 'zh') {
  return stageLabel(stageOf(age), locale)
}

export function getStageKey(age: number) {
  return stageOf(age)
}

export function getAvailableChoiceCount(state: GameState) {
  return state.pending?.choices.length ?? 0
}

export function selectChallenge(state: GameState, challengeId: string | null) {
  if (state.age !== 0 || state.status !== 'playing' || state.challengeApplied) {
    return state
  }
  state.challengeId = getChallengeById(challengeId)?.id ?? null
  saveGame(state)
  return state
}

export function setLocale(state: GameState, locale: Locale) {
  state.locale = locale
  saveGame(state)
  return state
}
