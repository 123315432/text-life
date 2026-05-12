import { CAREERS } from '../data/careers'
import { ACHIEVEMENTS } from '../data/achievements'
import { CHALLENGES, SETTLEMENT_BADGES, getChallengeById, getChallengeProgress } from '../data/challenges'
import {
  localizeBirthplace,
  localizeCause,
  localizeFamily,
  localizeRank,
  localizeStage,
  localizeTalent,
  localizeChoiceLabel,
  localizeEventText,
  localizeEventTitle,
  localizeEventChoice,
} from '../data/translations'
import type { GameState, LifeStage, Locale, PromptChoice, Stats } from '../core/types'
import { getCareerName, getStage } from '../core/game'
import { STAT_KEYS } from '../core/types'
import { clamp, escapeHtml, formatStatDelta, highestStat, statLabel } from '../core/utils'

interface Copy {
  appTitle: string
  generation: (value: number) => string
  ageCaption: string
  ageUnit: string
  lifeStage: string
  career: string
  brightest: string
  birthplace: string
  family: string
  talent: string
  vitals: string
  currentSelf: string
  originFile: string
  legacy: string
  currentPage: string
  storyStart: string
  yearsWalked: (age: number, title: string) => string
  deathPage: (age: number) => string
  keepGoingPage: string
  fragments: string
  recordsTitle: string
  latestCount: string
  next: string
  finishLife: string
  continueLife: string
  continueForward: string
  chooseFirst: string
  deathHint: string
  yearlyHint: string
  mainDeath: string
  mainAdvance: string
  save: string
  load: string
  share: string
  reset: string
  rebirth: string
  careerPool: string
  adultRoad: string
  chosen: string
  unlockCareer: string
  fateChallenge: string
  challengeDeck: string
  challengeOpen: string
  challengeLocked: string
  freeLife: string
  freeLifeDesc: string
  challengeEffect: string
  challengeGoals: string
  challengeCompletion: string
  settlementBadges: string
  noSettlementBadges: string
  achievementShelf: string
  unlockedCount: (count: number) => string
  calmYear: string
  yourTurn: string
  emptyPrompt: string
  careerChoice: string
  ageEvent: string
  auto: string
  settlement: string
  deathTitle: (rank: string) => string
  points: string
  endAge: string
  lastCareer: string
  cause: string
  nextLegacy: string
  noAchievements: string
  blankLegacyTitle: string
  blankLegacyDetail: string
  warmLegacyTitle: string
  langToggle: string
  langLabel: string
  birthFallback: string
  choiceCount: (count: number) => string
  optionLabel: (index: number) => string
  effectLabel: string
}

const COPY: Record<Locale, Copy> = {
  zh: {
    appTitle: '文字人生',
    generation: (value: number) => `第 ${value} 世`,
    ageCaption: '今年',
    ageUnit: '岁',
    lifeStage: '人生阶段',
    career: '职业',
    brightest: '当前最亮的是',
    birthplace: '出生地',
    family: '家庭',
    talent: '天赋',
    vitals: '生命体征',
    currentSelf: '此刻的你',
    originFile: '出身档案',
    legacy: '前世余温',
    currentPage: '眼下这一页',
    storyStart: '故事刚刚开始，第一页还带着新纸的温度。',
    yearsWalked: (age: number, title: string) => `你已经走过 ${age} 年，最近一页写着「${title}」。`,
    deathPage: (age: number) => `这一生的结尾停在 ${age} 岁，下一次开场会带着一点新的继承。`,
    keepGoingPage: '按下“度过一年”，让时间继续流动，新的片段会自己出现。',
    fragments: '人生片段',
    recordsTitle: '时间会把选择写成记录',
    latestCount: '最近 12 条',
    next: '下一步',
    finishLife: '把这一生交给下一世',
    continueLife: '继续把日子往前过',
    continueForward: '继续向前',
    chooseFirst: '先完成当前选择，时间才会继续流动。',
    deathHint: '你可以转世继承一点余温，也可以重新开始。',
    yearlyHint: '每一年都会触发新的事件或关键决定。',
    mainDeath: '转世重来',
    mainAdvance: '度过一年',
    save: '存档',
    load: '读档',
    share: '分享',
    reset: '新生',
    rebirth: '转世',
    careerPool: '职业池',
    adultRoad: '成年后的路',
    chosen: '当前已选',
    unlockCareer: '18 岁解锁',
    fateChallenge: '命运挑战',
    challengeDeck: '开局牌组',
    challengeOpen: '开局可选',
    challengeLocked: '已锁定',
    freeLife: '自由人生',
    freeLifeDesc: '不附加挑战目标，按正常人生节奏推进。',
    challengeEffect: '开局影响',
    challengeGoals: '挑战目标',
    challengeCompletion: '完成度',
    settlementBadges: '结算徽章',
    noSettlementBadges: '暂无徽章',
    achievementShelf: '成就架',
    unlockedCount: (count: number) => `已解锁 ${count}`,
    calmYear: '平稳年份',
    yourTurn: '本轮轮到你了',
    emptyPrompt: '点击“度过一年”推进年龄，系统会自动抽取对应年龄段事件，让生活继续往前走。',
    careerChoice: '职业选择',
    ageEvent: '年龄事件',
    auto: '自动发生',
    settlement: '人生结算',
    deathTitle: (rank: string) => `${rank}的一生`,
    points: '分',
    endAge: '终点年龄',
    lastCareer: '最后职业',
    cause: '谢幕原因',
    nextLegacy: '留给下一世',
    noAchievements: '无成就',
    blankLegacyTitle: '这一次是空白起笔',
    blankLegacyDetail: '没有前世继承，所有变化都由这一世亲手积累。',
    warmLegacyTitle: '前世还留了一点余温',
    langToggle: 'EN',
    langLabel: '切换到英文',
    birthFallback: '诞生',
    choiceCount: (count: number) => `${count} 个选择`,
    optionLabel: (index: number) => `选项 ${index + 1}`,
    effectLabel: '影响',
  },
  en: {
    appTitle: 'Text Life',
    generation: (value: number) => `Generation ${value}`,
    ageCaption: 'Age',
    ageUnit: 'yrs',
    lifeStage: 'Life Stage',
    career: 'Career',
    brightest: 'Brightest stat',
    birthplace: 'Birthplace',
    family: 'Family',
    talent: 'Talent',
    vitals: 'Vitals',
    currentSelf: 'Current Self',
    originFile: 'Origin File',
    legacy: 'Past Echo',
    currentPage: 'Current Page',
    storyStart: 'The story has just begun, and the first page still feels new.',
    yearsWalked: (age: number, title: string) => `You have lived ${age} years. The latest page says "${title}".`,
    deathPage: (age: number) => `This life ends at age ${age}. The next opening will carry a small inheritance.`,
    keepGoingPage: 'Press "Live One Year" to let time flow and reveal the next fragment.',
    fragments: 'Life Fragments',
    recordsTitle: 'Time turns choices into records',
    latestCount: 'Latest 12',
    next: 'Next',
    finishLife: 'Hand this life to the next one',
    continueLife: 'Keep moving forward',
    continueForward: 'Keep Going',
    chooseFirst: 'Finish the current choice before time can move.',
    deathHint: 'You can reincarnate with a small echo, or begin again.',
    yearlyHint: 'Each year triggers a new event or key decision.',
    mainDeath: 'Reincarnate',
    mainAdvance: 'Live One Year',
    save: 'Save',
    load: 'Load',
    share: 'Share',
    reset: 'New Life',
    rebirth: 'Rebirth',
    careerPool: 'Career Pool',
    adultRoad: 'Roads After Adulthood',
    chosen: 'Chosen',
    unlockCareer: 'Unlocks at 18',
    fateChallenge: 'Fate Challenge',
    challengeDeck: 'Opening Deck',
    challengeOpen: 'Selectable',
    challengeLocked: 'Locked',
    freeLife: 'Free Life',
    freeLifeDesc: 'No challenge goals attached. Life follows the normal pace.',
    challengeEffect: 'Opening effects',
    challengeGoals: 'Challenge Goals',
    challengeCompletion: 'Completion',
    settlementBadges: 'Settlement Badges',
    noSettlementBadges: 'No badges yet',
    achievementShelf: 'Achievements',
    unlockedCount: (count: number) => `${count} unlocked`,
    calmYear: 'Quiet Year',
    yourTurn: 'Your Turn',
    emptyPrompt: 'Click "Live One Year" to advance. The system will draw an age-appropriate event and keep life moving.',
    careerChoice: 'Career Choice',
    ageEvent: 'Age Event',
    auto: 'Automatic',
    settlement: 'Life Summary',
    deathTitle: (rank: string) => `${rank} Life`,
    points: 'pts',
    endAge: 'Final Age',
    lastCareer: 'Last Career',
    cause: 'Cause',
    nextLegacy: 'Next Legacy',
    noAchievements: 'No achievements',
    blankLegacyTitle: 'A blank first stroke',
    blankLegacyDetail: 'No past-life inheritance. Every change comes from this life.',
    warmLegacyTitle: 'A little warmth remains',
    langToggle: '中文',
    langLabel: 'Switch to Chinese',
    birthFallback: 'Birth',
    choiceCount: (count: number) => `${count} choices`,
    optionLabel: (index: number) => `Option ${index + 1}`,
    effectLabel: 'Effects',
  },
}

function t(locale: Locale) {
  return COPY[locale]
}

function h(value: string | number | null | undefined) {
  return escapeHtml(String(value ?? ''))
}

const axisBase = [
  { x: 50, y: 6 },
  { x: 92, y: 28 },
  { x: 76, y: 86 },
  { x: 24, y: 86 },
  { x: 8, y: 28 },
]

function stageTone(stage: LifeStage, locale: Locale) {
  return localizeStage(stage, locale)
}

function heroLine(state: GameState) {
  const locale = state.locale
  if (state.status === 'death') {
    if (locale === 'en') {
      return `This life stops at age ${state.age}, leaving a ${localizeRank(state.death?.rank ?? '普通', locale)} echo.`
    }
    return `这一生停在 ${state.age} 岁，留下 ${state.death?.rank ?? '普通'} 的回响。`
  }
  if (state.age === 0 && !state.challengeApplied) {
    if (locale === 'en') {
      return 'Before the first year begins, you can accept a fate challenge or keep a free life.'
    }
    return '第一年开始前，你可以接受一个命运挑战，也可以保留自由人生。'
  }
  if (state.pending) {
    if (locale === 'en') {
      return `This step can reshape what follows. A ${stageTone(state.pending.stage, locale)} answer is waiting.`
    }
    return `眼前这一步会改写往后的轨迹，${stageTone(state.pending.stage, locale)}的答案正在等你落笔。`
  }
  if (locale === 'en') {
    return `The air of ${localizeBirthplace(state.birthplace, locale)} and daily life in a ${localizeFamily(state.family, locale)} are still shaping you.`
  }
  return `${state.birthplace}的风和${state.family}的日常，还在慢慢塑造你。`
}

function legacyCopy(state: GameState) {
  const copy = t(state.locale)
  const hasLegacy = STAT_KEYS.some((key) => state.legacyBonus[key] > 0)
  if (!hasLegacy) {
    return {
      title: copy.blankLegacyTitle,
      detail: copy.blankLegacyDetail,
    }
  }
  return {
    title: copy.warmLegacyTitle,
    detail: formatStatDelta(state.legacyBonus, state.locale),
  }
}

function statRows(stats: Stats, locale: Locale) {
  return STAT_KEYS.map((key) => {
    const value = stats[key]
    return `
      <div class="stat-row">
        <span class="stat-name">${h(statLabel(key, locale))}</span>
        <span class="stat-value">${h(value)}</span>
        <span class="stat-bar" data-stat-key="${key}"><i style="width:${value}%"></i></span>
      </div>
    `
  }).join('')
}

function radarPolygon(stats: Stats) {
  const points = axisBase
    .map((axis, index) => {
      const key = STAT_KEYS[index]
      const ratio = clamp(stats[key] / 100, 0, 1)
      const x = 50 + (axis.x - 50) * ratio
      const y = 50 + (axis.y - 50) * ratio
      return `${x.toFixed(1)}% ${y.toFixed(1)}%`
    })
    .join(', ')
  const grid = axisBase.map((axis) => `${axis.x}% ${axis.y}%`).join(', ')
  return { points, grid }
}

function choiceMarkup(choice: PromptChoice, index: number, locale: Locale, promptId: string) {
  const copy = t(locale)
  const career = choice.careerId ? CAREERS.find((item) => item.id === choice.careerId) : null
  const eventChoice = localizeEventChoice(promptId, index, choice.label, choice.hint, locale)
  const label = locale === 'zh'
    ? choice.label
    : choice.labelEn ?? career?.nameEn ?? eventChoice.label
  const hint = locale === 'zh'
    ? choice.hint
    : choice.hintEn ?? career?.descEn ?? eventChoice.hint
  const effect = formatStatDelta(choice.effects, locale)
  const ariaLabel = `${copy.optionLabel(index)}: ${label}. ${copy.effectLabel}: ${effect}`
  return `
    <button class="choice-card" data-action="choice" data-index="${index}" type="button" aria-label="${h(ariaLabel)}">
      <span class="choice-index">${h(index + 1)}</span>
      <span class="choice-body">
        <strong>${h(label)}</strong>
        <span class="choice-hint">${h(hint)}</span>
        <small class="choice-effect"><b>${h(copy.effectLabel)}</b>${h(effect)}</small>
      </span>
    </button>
  `
}

function historyTitle(entry: GameState['history'][number], locale: Locale) {
  return locale === 'zh' ? entry.title : entry.titleEn ?? localizeEventTitle(entry.promptId, entry.title, locale)
}

function historyText(entry: GameState['history'][number], locale: Locale) {
  return locale === 'zh' ? entry.text : entry.textEn ?? localizeEventText(entry.promptId, entry.text, locale)
}

function historyChoice(entry: GameState['history'][number], locale: Locale, auto: string) {
  if (locale === 'zh') {
    return entry.choice ?? auto
  }
  return entry.choiceEn ?? localizeChoiceLabel(entry.promptId, entry.choice, locale) ?? auto
}

function historyDelta(entry: GameState['history'][number], locale: Locale) {
  if (locale === 'zh' || entry.deltaTextEn) {
    return locale === 'zh' ? entry.deltaText : entry.deltaTextEn
  }
  const settlement = entry.deltaText.match(/^评分 (\d+)，评级 (.+)$/)
  if (settlement) {
    return `Score ${settlement[1]}, rank ${localizeRank(settlement[2], locale)}`
  }
  if (entry.deltaText === '先天属性已生成') {
    return 'Innate stats generated'
  }
  const inherited = entry.deltaText.match(/^继承 (.+)$/)
  const text = inherited?.[1] ?? entry.deltaText
  const converted = text.replaceAll(' / ', '|').split('|').map((part) => {
    const match = part.match(/^(颜值|智力|体魄|运气|幸福)([+-]\d+)$/)
    if (!match) {
      return part === '没有变化' ? 'No change' : part
    }
    const label = {
      颜值: 'Looks',
      智力: 'Intellect',
      体魄: 'Body',
      运气: 'Luck',
      幸福: 'Joy',
    }[match[1]]
    return `${label}${match[2]}`
  })
  const convertedText = converted.join(' / ')
  return inherited ? `Inherited ${convertedText}` : convertedText
}

function historyMarkup(state: GameState) {
  const copy = t(state.locale)
  const items = [...state.history].reverse().slice(0, 12)
  return items
    .map(
      (entry) => `
        <article class="timeline-card">
          <header>
            <span class="age-badge">${h(entry.age)}${state.locale === 'zh' ? '岁' : ''}</span>
            <span class="stage-badge">${h(stageTone(entry.stage, state.locale))}</span>
          </header>
          <h3>${h(historyTitle(entry, state.locale))}</h3>
          <p>${h(historyText(entry, state.locale))}</p>
          <div class="timeline-foot">
            <span>${h(historyChoice(entry, state.locale, copy.auto))}</span>
            <span>${h(historyDelta(entry, state.locale))}</span>
          </div>
        </article>
      `,
    )
    .join('')
}

function careerList(state: GameState) {
  const locale = state.locale
  return CAREERS.map(
    (career) => `
      <li class="${career.id === state.careerId ? 'active' : ''}">
        <b>${h(locale === 'zh' ? career.name : career.nameEn)}</b>
        <span>${h(locale === 'zh' ? career.desc : career.descEn)}</span>
      </li>
    `,
  ).join('')
}

function challengePanel(state: GameState) {
  const copy = t(state.locale)
  const locale = state.locale
  const canChoose = state.age === 0 && state.status === 'playing' && !state.challengeApplied
  const activeChallenge = getChallengeById(state.challengeId)
  const progress = getChallengeProgress(state)
  const statusText = canChoose ? copy.challengeOpen : copy.challengeLocked
  const activeName = activeChallenge
    ? locale === 'zh' ? activeChallenge.name : activeChallenge.nameEn
    : copy.freeLife
  const activeDesc = activeChallenge
    ? locale === 'zh' ? activeChallenge.desc : activeChallenge.descEn
    : copy.freeLifeDesc
  const selector = canChoose ? `
    <div class="challenge-options">
      <button class="challenge-card ${state.challengeId === null ? 'active' : ''}" data-action="challenge" data-challenge-id="" type="button">
        <span>${h(copy.freeLife)}</span>
        <strong>${h(copy.freeLife)}</strong>
        <small>${h(copy.freeLifeDesc)}</small>
      </button>
      ${CHALLENGES.map((challenge) => {
        const selected = state.challengeId === challenge.id
        return `
          <button class="challenge-card ${selected ? 'active' : ''}" data-action="challenge" data-challenge-id="${h(challenge.id)}" type="button">
            <span>${h(locale === 'zh' ? challenge.difficulty : challenge.difficultyEn)}</span>
            <strong>${h(locale === 'zh' ? challenge.name : challenge.nameEn)}</strong>
            <small>${h(locale === 'zh' ? challenge.desc : challenge.descEn)}</small>
            <em>${h(copy.challengeEffect)}: ${h(formatStatDelta(challenge.initialEffects, locale))}</em>
          </button>
        `
      }).join('')}
    </div>
  ` : ''
  const goals = progress ? `
    <div class="challenge-progress">
      <div class="challenge-progress-head">
        <span>${h(copy.challengeGoals)}</span>
        <b>${h(progress.completed)}/${h(progress.total)} · ${h(progress.completion)}%</b>
      </div>
      ${progress.goals.map((goal) => `
        <div class="challenge-goal ${goal.complete ? 'complete' : ''}">
          <div>
            <span>${h(locale === 'zh' ? goal.label : goal.labelEn)}</span>
            <b>${h(Math.min(goal.value, goal.target))}/${h(goal.target)}</b>
          </div>
          <i><span style="width:${goal.percent}%"></span></i>
        </div>
      `).join('')}
    </div>
  ` : ''
  return `
    <div class="challenge-panel">
      <div class="section-heading compact">
        <div>
          <p class="section-kicker">${h(copy.fateChallenge)}</p>
          <h2>${h(copy.challengeDeck)}</h2>
        </div>
        <span class="section-note">${h(statusText)}</span>
      </div>
      <article class="challenge-current ${activeChallenge ? 'active' : ''}">
        <span>${h(activeChallenge ? locale === 'zh' ? activeChallenge.badge : activeChallenge.badgeEn : copy.freeLife)}</span>
        <strong>${h(activeName)}</strong>
        <p>${h(activeDesc)}</p>
      </article>
      ${selector}
      ${goals}
    </div>
  `
}

function achievementShelf(state: GameState) {
  const copy = t(state.locale)
  const unlocked = ACHIEVEMENTS.filter((achievement) => state.achievements.includes(achievement.id))
  const items = unlocked.length > 0 ? unlocked : ACHIEVEMENTS.slice(0, 4)
  return `
    <div class="achievement-shelf">
      <div class="section-heading compact">
        <div>
          <p class="section-kicker">${h(copy.achievementShelf)}</p>
          <h2>${h(copy.unlockedCount(unlocked.length))}</h2>
        </div>
      </div>
      <div class="achievement-chips ${unlocked.length === 0 ? 'locked' : ''}">
        ${items.map((achievement) => `
          <span>
            ${h(state.locale === 'zh' ? achievement.name : achievement.nameEn)}
            <small>${h(state.locale === 'zh' ? achievement.desc : achievement.descEn)}</small>
          </span>
        `).join('')}
      </div>
    </div>
  `
}

function promptPanel(state: GameState) {
  const copy = t(state.locale)
  if (!state.pending) {
    return `
      <div class="prompt empty">
        <header>
          <span class="prompt-type">${h(copy.calmYear)}</span>
          <span class="prompt-stage">${h(getStage(state.age, state.locale))}</span>
        </header>
        <h2>${h(copy.yourTurn)}</h2>
        <p>${h(copy.emptyPrompt)}</p>
      </div>
    `
  }
  const title = state.locale === 'zh'
    ? state.pending.title
    : state.pending.titleEn ?? localizeEventTitle(state.pending.id, state.pending.title, state.locale)
  const text = state.locale === 'zh'
    ? state.pending.text
    : state.pending.textEn ?? localizeEventText(state.pending.id, state.pending.text, state.locale)
  return `
    <div class="prompt">
      <header>
        <div class="prompt-status">
          <span class="prompt-type">${h(state.pending.kind === 'career' ? copy.careerChoice : copy.ageEvent)}</span>
          <span class="prompt-stage">${h(stageTone(state.pending.stage, state.locale))}</span>
        </div>
        <span class="section-note">${h(copy.choiceCount(state.pending.choices.length))}</span>
      </header>
      <h2>${h(title)}</h2>
      <p style="${((_n) => `animation:typewriter-reveal ${Math.min(2,_n*0.025).toFixed(2)}s steps(${_n},end) forwards;overflow:hidden;`)(Math.max(1,[...text].length))}">${h(text)}</p>
      <div class="choice-list" role="list">
        ${state.pending.choices.map((choice, index) => choiceMarkup(choice, index, state.locale, state.pending?.id ?? '')).join('')}
      </div>
    </div>
  `
}

function deathPanel(state: GameState) {
  if (!state.death) {
    return ''
  }
  const copy = t(state.locale)
  const summary = state.death
  const rank = localizeRank(summary.rank, state.locale)
  const careerName = getCareerName(state.careerId, state.locale)
  const cause = localizeCause(summary.cause, state.locale)
  const achievementNames = summary.achievements.map((id) => {
    const achievement = ACHIEVEMENTS.find((item) => item.id === id)
    return state.locale === 'zh' ? achievement?.name ?? id : achievement?.nameEn ?? achievement?.name ?? id
  })
  const settlementBadgeNames = summary.badges.map((id) => {
    const badge = SETTLEMENT_BADGES.find((item) => item.id === id)
    return state.locale === 'zh' ? badge?.name ?? id : badge?.nameEn ?? badge?.name ?? id
  })
  const challengeName = summary.challengeId
    ? state.locale === 'zh' ? summary.challengeName : summary.challengeNameEn
    : copy.freeLife
  const challengeBadge = summary.challengeId
    ? state.locale === 'zh' ? summary.challengeBadge : summary.challengeBadgeEn
    : copy.freeLife
  const challengeCompletion = summary.challengeTotalGoals > 0
    ? `${summary.challengeCompletedGoals}/${summary.challengeTotalGoals} · ${summary.challengeCompletion}%`
    : '-'
  return `
    <section class="death-panel">
      <div class="section-heading compact">
        <div>
          <p class="section-kicker">${h(copy.settlement)}</p>
          <h2>${h(copy.deathTitle(rank))}</h2>
        </div>
        <div class="death-summary-actions">
          <span class="section-note">${h(summary.score)} ${h(copy.points)}</span>
          <button class="share-button" data-action="share" type="button">${h(copy.share)}</button>
        </div>
      </div>
      <div class="death-grid">
        <div>
          <span>${h(copy.endAge)}</span>
          <strong>${h(summary.age)} ${h(copy.ageUnit)}</strong>
        </div>
        <div>
          <span>${h(copy.lastCareer)}</span>
          <strong>${h(careerName)}</strong>
        </div>
        <div>
          <span>${h(copy.cause)}</span>
          <strong>${h(cause)}</strong>
        </div>
        <div>
          <span>${h(copy.nextLegacy)}</span>
          <strong>${h(formatStatDelta(summary.legacyBonus, state.locale))}</strong>
        </div>
        <div>
          <span>${h(copy.fateChallenge)}</span>
          <strong>${h(challengeName)}</strong>
        </div>
        <div>
          <span>${h(copy.challengeCompletion)}</span>
          <strong>${h(challengeCompletion)}</strong>
        </div>
      </div>
      <div class="settlement-badge-block">
        <span class="challenge-medal">${h(challengeBadge)}</span>
        <div>
          <b>${h(copy.settlementBadges)}</b>
          <p>${settlementBadgeNames.map((name) => `<span>${h(name)}</span>`).join('') || `<span>${h(copy.noSettlementBadges)}</span>`}</p>
        </div>
      </div>
      <div class="achievement-list">
        ${achievementNames.map((name) => `<span>${h(name)}</span>`).join('') || `<span>${h(copy.noAchievements)}</span>`}
      </div>
    </section>
  `
}

export function renderApp(state: GameState) {
  const radar = radarPolygon(state.stats)
  const dominant = highestStat(state.stats)
  const latest = state.history[state.history.length - 1]
  const legacy = legacyCopy(state)
  const copy = t(state.locale)
  const latestTitle = latest ? historyTitle(latest, state.locale) : copy.birthFallback
  const currentTitle = state.pending
    ? state.locale === 'zh'
      ? state.pending.title
      : state.pending.titleEn ?? localizeEventTitle(state.pending.id, state.pending.title, state.locale)
    : state.status === 'death' ? copy.settlement : copy.continueForward
  const currentText = state.pending
    ? state.locale === 'zh'
      ? state.pending.text
      : state.pending.textEn ?? localizeEventText(state.pending.id, state.pending.text, state.locale)
    : state.status === 'death' ? copy.deathPage(state.age) : copy.keepGoingPage
  const origin = `${localizeBirthplace(state.birthplace, state.locale)} · ${localizeFamily(state.family, state.locale)}`
  return `
    <main class="shell">
      <section class="top-panel">
        <div class="hero-copy">
          <div class="hero-topline">
            <p class="eyebrow">${h(copy.appTitle)} · ${h(copy.generation(state.generation))}</p>
            <button class="locale-button" data-action="locale" type="button" aria-label="${h(copy.langLabel)}">${h(copy.langToggle)}</button>
          </div>
          <div class="title-row">
            <div class="age-block">
              <span class="age-caption">${h(copy.ageCaption)}</span>
              <h1>${h(state.age)} <span>${h(copy.ageUnit)}</span></h1>
              <p class="hero-line">${h(heroLine(state))}</p>
            </div>
            <div class="meta-card">
              <span class="meta-kicker">${h(copy.lifeStage)}</span>
              <strong>${h(getStage(state.age, state.locale))}</strong>
              <p>${h(copy.career)}: ${h(getCareerName(state.careerId, state.locale))}</p>
              <small>${h(localizeTalent(state.talent, state.locale))} · ${h(copy.brightest)}: ${h(statLabel(dominant, state.locale))}</small>
            </div>
          </div>
          <div class="identity-strip">
            <article class="identity-card">
              <span>${h(copy.birthplace)}</span>
              <strong>${h(localizeBirthplace(state.birthplace, state.locale))}</strong>
            </article>
            <article class="identity-card">
              <span>${h(copy.family)}</span>
              <strong>${h(localizeFamily(state.family, state.locale))}</strong>
            </article>
            <article class="identity-card">
              <span>${h(copy.talent)}</span>
              <strong>${h(localizeTalent(state.talent, state.locale))}</strong>
            </article>
          </div>
        </div>

        <div class="dashboard">
          <section class="radar-panel">
            <div class="panel-heading">
              <div>
                <p class="section-kicker">${h(copy.vitals)}</p>
                <h2>${h(copy.currentSelf)}</h2>
              </div>
              <span class="section-note">${h(statLabel(dominant, state.locale))} ${h(state.stats[dominant])}</span>
            </div>
            <div class="radar-wrap">
              <div class="radar-grid"></div>
              <div class="radar-fill" style="clip-path: polygon(${radar.points})"></div>
              <div class="radar-outline" style="clip-path: polygon(${radar.grid})"></div>
              ${STAT_KEYS.map((key, index) => {
                const angle = index * 72 - 90
                return `
                  <span class="radar-label" style="--angle:${angle}deg">${h(statLabel(key, state.locale))} ${h(state.stats[key])}</span>
                `
              }).join('')}
            </div>
            <div class="stat-grid">
              ${statRows(state.stats, state.locale)}
            </div>
          </section>

          <div class="memory-column">
            <article class="memory-note">
              <span>${h(copy.originFile)}</span>
              <strong>${h(origin)}</strong>
              <p>${h(state.age === 0 ? copy.storyStart : copy.yearsWalked(state.age, latestTitle))}</p>
            </article>
            <article class="memory-note">
              <span>${h(copy.legacy)}</span>
              <strong>${h(legacy.title)}</strong>
              <p>${h(legacy.detail)}</p>
            </article>
            <article class="memory-note">
              <span>${h(copy.currentPage)}</span>
              <strong>${h(currentTitle)}</strong>
              <p>${h(currentText)}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="mid-panel">
        <div class="section-heading">
          <div>
            <p class="section-kicker">${h(copy.fragments)}</p>
            <h2>${h(copy.recordsTitle)}</h2>
          </div>
          <span class="section-note">${h(copy.latestCount)}</span>
        </div>
        ${promptPanel(state)}
        <div class="timeline-shell">
          ${historyMarkup(state)}
        </div>
        ${deathPanel(state)}
      </section>

      <section class="bottom-panel">
        <div class="control-head">
          <div>
            <p class="section-kicker">${h(copy.next)}</p>
            <h2>${h(state.status === 'death' ? copy.finishLife : copy.continueLife)}</h2>
          </div>
          <p>${h(state.status === 'prompt' ? copy.chooseFirst : state.status === 'death' ? copy.deathHint : copy.yearlyHint)}</p>
        </div>
        <button class="main-action" data-action="advance" type="button" ${state.status === 'prompt' ? 'disabled' : ''}>
          ${h(state.status === 'death' ? copy.mainDeath : copy.mainAdvance)}
        </button>
        <div class="utility-row">
          <button data-action="save" type="button">${h(copy.save)}</button>
          <button data-action="load" type="button">${h(copy.load)}</button>
          <button class="share-button" data-action="share" type="button">${h(copy.share)}</button>
          <button data-action="reset" type="button">${h(copy.reset)}</button>
          <button data-action="rebirth" type="button" ${state.status === 'death' ? '' : 'disabled'}>${h(copy.rebirth)}</button>
        </div>
      </section>

      <aside class="side-panel">
        ${challengePanel(state)}
        <div class="section-heading compact">
          <div>
            <p class="section-kicker">${h(copy.careerPool)}</p>
            <h2>${h(copy.adultRoad)}</h2>
          </div>
          <span class="section-note">${h(state.careerId ? copy.chosen : copy.unlockCareer)}</span>
        </div>
        <ul>${careerList(state)}</ul>
        ${achievementShelf(state)}
      </aside>
    </main>
  `
}
