import type {
  ChallengeDef,
  ChallengeProgress,
  GameState,
  SettlementBadgeDef,
  DeathSummary,
} from '../core/types'

function boundedPercent(value: number, target: number) {
  if (target <= 0) {
    return value > 0 ? 100 : 0
  }
  return Math.max(0, Math.min(100, Math.round((value / target) * 100)))
}

function completedAchievementCount(state: GameState) {
  return Math.max(0, state.achievements.length - state.challengeAchievementBaseline)
}

function lifeChoiceCount(state: GameState) {
  return state.challengeChoiceCount
}

export const CHALLENGES: ChallengeDef[] = [
  {
    id: 'frail-spark',
    name: '病弱微光',
    nameEn: 'Frail Spark',
    desc: '体魄大幅降低，用更谨慎的一生把身体重新养回来。',
    descEn: 'Start with a much weaker body and rebuild it through careful living.',
    badge: '微光未灭',
    badgeEn: 'Spark Unbroken',
    difficulty: '困难',
    difficultyEn: 'Hard',
    initialEffects: { physique: -26, happiness: -6, intelligence: 4 },
    startingFlags: ['challenge', 'frail'],
    goals: [
      {
        id: 'reach-60',
        label: '活到 60 岁',
        labelEn: 'Reach age 60',
        target: 60,
        progress: (state) => state.age,
      },
      {
        id: 'body-65',
        label: '体魄达到 65',
        labelEn: 'Raise Body to 65',
        target: 65,
        progress: (state) => state.stats.physique,
      },
      {
        id: 'joy-70',
        label: '幸福达到 70',
        labelEn: 'Raise Joy to 70',
        target: 70,
        progress: (state) => state.stats.happiness,
      },
    ],
  },
  {
    id: 'humble-climb',
    name: '寒门逆袭',
    nameEn: 'Humble Climb',
    desc: '运气和幸福偏低开局，靠职业、学习和长期积累翻盘。',
    descEn: 'Begin with low luck and joy, then climb through work, study, and time.',
    badge: '从低处起身',
    badgeEn: 'Risen From Low Ground',
    difficulty: '挑战',
    difficultyEn: 'Challenge',
    initialEffects: { luck: -14, happiness: -10, intelligence: -4 },
    startingFlags: ['challenge', 'humble'],
    goals: [
      {
        id: 'choose-career',
        label: '选择职业',
        labelEn: 'Choose a career',
        target: 1,
        progress: (state) => (state.careerId ? 1 : 0),
      },
      {
        id: 'intellect-80',
        label: '智力达到 80',
        labelEn: 'Raise Intellect to 80',
        target: 80,
        progress: (state) => state.stats.intelligence,
      },
      {
        id: 'four-achievements',
        label: '解锁 4 项成就',
        labelEn: 'Unlock 4 achievements',
        target: 4,
        progress: completedAchievementCount,
      },
    ],
  },
  {
    id: 'storm-runner',
    name: '风暴旅人',
    nameEn: 'Storm Runner',
    desc: '体魄和运气受损，但每一次选择都在替你积累穿越风暴的履历。',
    descEn: 'Start with damaged body and luck, then build a record of surviving choices.',
    badge: '穿过风暴',
    badgeEn: 'Through the Storm',
    difficulty: '挑战',
    difficultyEn: 'Challenge',
    initialEffects: { physique: -10, luck: -10, happiness: 4 },
    startingFlags: ['challenge', 'storm'],
    goals: [
      {
        id: 'twenty-five-choices',
        label: '记录 25 次人生片段',
        labelEn: 'Record 25 life fragments',
        target: 25,
        progress: lifeChoiceCount,
      },
      {
        id: 'luck-75',
        label: '运气达到 75',
        labelEn: 'Raise Luck to 75',
        target: 75,
        progress: (state) => state.stats.luck,
      },
      {
        id: 'age-45',
        label: '活到 45 岁',
        labelEn: 'Reach age 45',
        target: 45,
        progress: (state) => state.age,
      },
    ],
  },
]

export const SETTLEMENT_BADGES: SettlementBadgeDef[] = [
  {
    id: 'challenge-complete',
    name: '挑战完成',
    nameEn: 'Challenge Complete',
    desc: '本世命运挑战目标全部达成。',
    descEn: 'Complete every goal of the active fate challenge.',
    test: (state, summary) =>
      summary.challengeId !== null &&
      summary.challengeTotalGoals > 0 &&
      summary.challengeCompletedGoals === summary.challengeTotalGoals &&
      summary.challengeCompletion === 100 &&
      getChallengeProgress(state)?.completion === 100,
  },
  {
    id: 'long-road',
    name: '长路走完',
    nameEn: 'Long Road',
    desc: '活到 80 岁以上。',
    descEn: 'Reach age 80 or beyond.',
    test: (_state, summary) => summary.age >= 80,
  },
  {
    id: 'high-score-life',
    name: '高分人生',
    nameEn: 'High-Score Life',
    desc: '人生评分达到 900。',
    descEn: 'Reach a life score of 900.',
    test: (_state, summary) => summary.score >= 900,
  },
  {
    id: 'many-medals',
    name: '满架勋章',
    nameEn: 'Medal Shelf',
    desc: '结算时拥有 5 项以上成就。',
    descEn: 'End life with at least 5 achievements.',
    test: (_state, summary) => summary.achievements.length >= 5,
  },
]

export function getChallengeById(challengeId: string | null) {
  return CHALLENGES.find((challenge) => challenge.id === challengeId) ?? null
}

export function getChallengeProgress(state: GameState): ChallengeProgress | null {
  if (!state.challengeApplied) {
    return null
  }
  const challenge = getChallengeById(state.challengeId)
  if (!challenge) {
    return null
  }
  const goals = challenge.goals.map((goal) => {
    const rawValue = goal.progress(state)
    const value = Number.isFinite(rawValue) ? Math.max(0, Math.round(rawValue)) : 0
    const percent = boundedPercent(value, goal.target)
    return {
      id: goal.id,
      label: goal.label,
      labelEn: goal.labelEn,
      value,
      target: goal.target,
      percent,
      complete: value >= goal.target,
    }
  })
  const completed = goals.filter((goal) => goal.complete).length
  const total = goals.length
  return {
    challenge,
    goals,
    completed,
    total,
    completion: total > 0 ? Math.round((completed / total) * 100) : 0,
  }
}

export function getSettlementBadgeIds(state: GameState, summary: DeathSummary) {
  return SETTLEMENT_BADGES.filter((badge) => badge.test(state, summary)).map((badge) => badge.id)
}
