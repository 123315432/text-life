export const STAT_KEYS = [
  'appearance',
  'intelligence',
  'physique',
  'luck',
  'happiness',
] as const

export type StatKey = (typeof STAT_KEYS)[number]

export type Locale = 'zh' | 'en'

export type LifeStage = 'childhood' | 'teen' | 'young' | 'middle' | 'elder'

export type GameStatus = 'playing' | 'prompt' | 'death'

export type EventRarity = 'common' | 'rare' | 'epic' | 'legendary'

export interface Stats {
  appearance: number
  intelligence: number
  physique: number
  luck: number
  happiness: number
}

export type StatDelta = Partial<Stats>

export interface PromptChoice {
  label: string
  labelEn?: string
  hint: string
  hintEn?: string
  effects: StatDelta
  addFlags?: string[]
  removeFlags?: string[]
  endLife?: string
  careerId?: string
}

export interface Prompt {
  kind: 'event' | 'career'
  id: string
  title: string
  titleEn?: string
  text: string
  textEn?: string
  stage: LifeStage
  source: string
  tags: string[]
  choices: PromptChoice[]
}

export interface HistoryEntry {
  age: number
  stage: LifeStage
  promptId: string
  title: string
  titleEn?: string
  text: string
  textEn?: string
  choice?: string
  choiceEn?: string
  deltaText: string
  deltaTextEn?: string
}

export interface DeathSummary {
  cause: string
  score: number
  rank: string
  achievements: string[]
  careerName: string
  careerNameEn: string
  age: number
  stats: Stats
  legacyBonus: Stats
  challengeId: string | null
  challengeName: string
  challengeNameEn: string
  challengeBadge: string
  challengeBadgeEn: string
  challengeCompletedGoals: number
  challengeTotalGoals: number
  challengeCompletion: number
  badges: string[]
}

export interface CareerDef {
  id: string
  name: string
  nameEn: string
  desc: string
  descEn: string
  tags: string[]
  entryBonus: StatDelta
  yearlyBonus: StatDelta
}

export interface AchievementDef {
  id: string
  name: string
  nameEn: string
  desc: string
  descEn: string
  test: (state: GameState) => boolean
}

export interface EventDef {
  id: string
  stages: LifeStage[]
  rarity?: EventRarity
  title: string
  titleEn?: string
  text: (state: GameState, locale?: Locale) => string
  textEn?: string
  tags: string[]
  baseWeight: number
  unique?: boolean
  minAge?: number
  maxAge?: number
  choices: PromptChoice[]
}

export interface ChallengeGoalDef {
  id: string
  label: string
  labelEn: string
  target: number
  progress: (state: GameState) => number
}

export interface ChallengeDef {
  id: string
  name: string
  nameEn: string
  desc: string
  descEn: string
  badge: string
  badgeEn: string
  difficulty: string
  difficultyEn: string
  initialEffects: StatDelta
  startingFlags: string[]
  goals: ChallengeGoalDef[]
}

export interface ChallengeGoalProgress {
  id: string
  label: string
  labelEn: string
  value: number
  target: number
  percent: number
  complete: boolean
}

export interface ChallengeProgress {
  challenge: ChallengeDef
  goals: ChallengeGoalProgress[]
  completed: number
  total: number
  completion: number
}

export interface SettlementBadgeDef {
  id: string
  name: string
  nameEn: string
  desc: string
  descEn: string
  test: (state: GameState, summary: DeathSummary) => boolean
}

export interface GameState {
  version: 1
  locale: Locale
  generation: number
  age: number
  stats: Stats
  legacyBonus: Stats
  birthplace: string
  family: string
  talent: string
  careerId: string | null
  challengeId: string | null
  challengeApplied: boolean
  challengeChoiceCount: number
  challengeAchievementBaseline: number
  flags: string[]
  history: HistoryEntry[]
  achievements: string[]
  status: GameStatus
  pending: Prompt | null
  death: DeathSummary | null
}
