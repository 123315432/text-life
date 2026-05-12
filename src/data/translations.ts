import type { LifeStage, Locale, StatKey } from '../core/types'
import { CAREERS } from './careers'
import { EVENT_POOL } from './events'

export const STAGE_LABELS: Record<Locale, Record<LifeStage, string>> = {
  zh: {
    childhood: '童年',
    teen: '青少年',
    young: '青年',
    middle: '中年',
    elder: '老年',
  },
  en: {
    childhood: 'Childhood',
    teen: 'Teen Years',
    young: 'Young Adult',
    middle: 'Midlife',
    elder: 'Elder Years',
  },
}

export const BIRTHPLACE_LABELS: Record<string, string> = {
  滨海小城: 'Seaside Town',
  山城巷口: 'Mountain City Alley',
  北方老街: 'Northern Old Street',
  江南雨镇: 'Rainy Jiangnan Town',
  边境小镇: 'Border Town',
  高原村落: 'Plateau Village',
}

export const FAMILY_LABELS: Record<string, string> = {
  温和普通家庭: 'Gentle Ordinary Family',
  忙碌双职工家庭: 'Busy Dual-Income Family',
  热闹大家庭: 'Lively Extended Family',
  漂泊型家庭: 'Rootless Family',
  书香家庭: 'Bookish Family',
  务实工薪家庭: 'Practical Working Family',
}

const STAT_TYPE_LABELS: Record<string, string> = {
  颜值: 'Looks',
  智力: 'Intellect',
  体魄: 'Body',
  运气: 'Luck',
  幸福: 'Joy',
}

export const RANK_LABELS: Record<string, string> = {
  传奇: 'Legendary',
  耀眼: 'Brilliant',
  稳健: 'Steady',
  普通: 'Ordinary',
  平凡: 'Plain',
}

export const CAUSE_LABELS: Record<string, string> = {
  寿终正寝: 'a natural ending',
  身体过载: 'physical overload',
  命运终止: 'fate closing the book',
  意外身故: 'an accident',
  疾病恶化: 'worsening illness',
  长期劳损: 'long-term strain',
  过度冒险: 'reckless risk',
  未知原因: 'an unknown cause',
}

const FIXED_HISTORY_LABELS: Record<string, { title: string; text?: string }> = {
  birth: {
    title: 'Birth',
  },
  rebirth: {
    title: 'Rebirth',
    text: 'The old life has faded. A new one opens again.',
  },
  death: {
    title: 'Life Summary',
  },
  'career-choice': {
    title: 'Eighteen: Choose a Career',
    text: 'Adulthood is not the destination. It is the first time the steering wheel is truly in your hands.',
  },
}

const LEGACY_CHOICE_LABELS: Record<string, Record<string, Record<Locale, string>>> = {
  'young-startup': {
    'all in': {
      zh: '孤注一掷',
      en: 'Go all in',
    },
  },
}

export const EVENT_TRANSLATIONS: Record<string, {
  title: string
  text: string
  choices: { label: string; hint: string }[]
}> = {
  'child-candy': {
    title: 'The Candy Jar Falls',
    text: 'You stand on tiptoe and steal one candy. The sweetness lights up the whole day.',
    choices: [
      { label: 'Share it', hint: 'Win a little affection.' },
      { label: 'Hide it for later', hint: 'A steady little plan.' },
      { label: 'Steal a second one', hint: 'Greed has a price.' },
    ],
  },
  'child-doodle': {
    title: 'Desk Doodles',
    text: 'You draw a small world of your own on the corner of the desk.',
    choices: [
      { label: 'Fill the whole corner', hint: 'Imagination takes over.' },
      { label: 'Erase it at once', hint: 'Keep discipline intact.' },
      { label: 'Invite your deskmate', hint: 'A social spark.' },
    ],
  },
  'child-rain': {
    title: 'Rainy Puddles',
    text: 'A rainstorm turns the playground into a natural amusement park.',
    choices: [
      { label: 'Jump right in', hint: 'You have a blast.' },
      { label: 'Watch from the side', hint: 'Safe, but dull.' },
      { label: 'Start a race', hint: 'A tiny team captain appears.' },
    ],
  },
  'child-speech': {
    title: 'First Time Speaking Up',
    text: 'The teacher asks you to stand and say something.',
    choices: [
      { label: 'Answer loudly', hint: 'Your courage grows.' },
      { label: 'Mumble through it', hint: 'Barely pass the moment.' },
      { label: 'Fake being sick', hint: 'Save face for now.' },
    ],
  },
  'child-cat': {
    title: 'A Stray Rubs Your Leg',
    text: 'A dirty little stray chooses you as temporary family.',
    choices: [
      { label: 'Adopt it', hint: 'Soft-hearted people are rarely unlucky.' },
      { label: 'Feed it and leave', hint: 'Leave a bit of kindness behind.' },
      { label: 'Post a photo', hint: 'Your social circle approves.' },
    ],
  },
  'child-fever': {
    title: 'Fever at Night',
    text: 'As your temperature rises, you learn that the body can have a temper too.',
    choices: [
      { label: 'Take the medicine', hint: 'You recover quickly.' },
      { label: 'Keep watching cartoons', hint: 'Progress slows a little.' },
      { label: 'Force yourself out to play', hint: 'Too stubborn.' },
    ],
  },
  'teen-exam': {
    title: 'Monthly Exam Crash',
    text: 'One test paper lights up every weak spot you have.',
    choices: [
      { label: 'Study late into the night', hint: 'Win back some points.' },
      { label: 'Sleep first', hint: 'Your mind clears up.' },
      { label: 'Blame the hard questions', hint: 'Shift the pressure away.' },
    ],
  },
  'teen-race': {
    title: 'Relay Race',
    text: 'On the track, only speed and breath remain.',
    choices: [
      { label: 'Sprint all out', hint: 'Fitness pays off.' },
      { label: 'Keep a steady pace', hint: 'Less dramatic, more reliable.' },
      { label: 'Show off a little', hint: 'Make the scene memorable.' },
    ],
  },
  'teen-radio': {
    title: 'Campus Radio Recruitment',
    text: 'The broadcast room needs help, and you are pushed to the door.',
    choices: [
      { label: 'Audition', hint: 'Your voice starts to matter.' },
      { label: 'Recommend someone else', hint: 'Be the helpful one.' },
      { label: 'Refuse directly', hint: 'Protect your comfort zone.' },
    ],
  },
  'teen-note': {
    title: 'A Passed Note',
    text: 'A tiny folded note lands on your desk.',
    choices: [
      { label: 'Reply carefully', hint: 'A relationship starts to sprout.' },
      { label: 'Write a short answer', hint: 'Polite, but restrained.' },
      { label: 'Pretend not to see it', hint: 'A little guilty.' },
    ],
  },
  'teen-training': {
    title: 'Competition Training',
    text: 'For the first time, you feel effort pulling you out of place.',
    choices: [
      { label: 'Keep grinding problems', hint: 'Intellect rises.' },
      { label: 'Step outside for air', hint: 'Your mood improves.' },
      { label: 'Study with friends', hint: 'Push each other forward.' },
    ],
  },
  'teen-runaway': {
    title: 'Half a Day Away from Home',
    text: 'You sneak out, trying to prove you have already grown up.',
    choices: [
      { label: 'Sit at the station', hint: 'See a wider world.' },
      { label: 'Browse a bookstore', hint: 'Books work better than arguing.' },
      { label: 'Return early', hint: 'The relationship softens.' },
    ],
  },
  'child-library': {
    title: 'Lost in the Library',
    text: 'The shelves feel like a small forest, and you lose track of time inside.',
    choices: [
      { label: 'Borrow a thick book', hint: 'Curiosity catches fire.' },
      { label: 'Ask the librarian', hint: 'Learn how to ask for help.' },
      { label: 'Read comics in a corner', hint: 'Joy becomes very specific.' },
    ],
  },
  'child-broken-vase': {
    title: 'Broken Vase',
    text: 'Shards scatter across the floor, and the room suddenly sounds very quiet.',
    choices: [
      { label: 'Confess first', hint: 'Trust is worth more than a vase.' },
      { label: 'Clean it up yourself', hint: 'Clumsy, but responsible.' },
      { label: 'Blame the wind', hint: 'The excuse is light; the guilt is heavy.' },
    ],
  },
  'teen-band': {
    title: 'Basement Band',
    text: 'In the after-school rehearsal room, noise starts to sound like freedom.',
    choices: [
      { label: 'Take lead vocals', hint: 'Your stage sense wakes up.' },
      { label: 'Learn bass', hint: 'Your rhythm steadies.' },
      { label: 'Recruit more people', hint: 'A network begins to form.' },
    ],
  },
  'teen-parttime': {
    title: 'Weekend Part-Time Job',
    text: 'The first money you earn yourself feels heavier than expected.',
    choices: [
      { label: 'Save it', hint: 'Practice delayed gratification.' },
      { label: 'Buy milk tea for friends', hint: 'Joy gets shared.' },
      { label: 'Take extra shifts', hint: 'Hardworking, but exhausting.' },
    ],
  },
  'young-firstjob': {
    title: 'First Job',
    text: 'Mornings after adulthood start a little earlier and feel much heavier.',
    choices: [
      { label: 'Work with your head down', hint: 'Build steady progress.' },
      { label: 'Ask for opportunities', hint: 'Bigger chances appear.' },
      { label: 'Observe while slacking', hint: 'Learn the rules first.' },
    ],
  },
  'young-roommate': {
    title: 'Shared Apartment',
    text: 'In one room, daily habits reveal more than personality.',
    choices: [
      { label: 'Cook voluntarily', hint: 'People like you more.' },
      { label: 'Set clear chores', hint: 'Boundaries stay clean.' },
      { label: 'Chat late at night', hint: 'The bond deepens.' },
    ],
  },
  'young-hop': {
    title: 'Job-Hopping Chance',
    text: 'A better position, and much more uncertainty.',
    choices: [
      { label: 'Jump immediately', hint: 'Luck and nerve step in together.' },
      { label: 'Wait a bit longer', hint: 'Take the steadier path.' },
      { label: 'Negotiate first', hint: 'A more mature move.' },
    ],
  },
  'young-love': {
    title: 'Confession Scene',
    text: 'You suddenly realize that feelings can make people tremble.',
    choices: [
      { label: 'Accept boldly', hint: 'Joy surges upward.' },
      { label: 'Decline gently', hint: 'End it with grace.' },
      { label: 'Delay the answer', hint: 'Let it hang longer.' },
    ],
  },
  'young-trip': {
    title: 'First Long Trip',
    text: 'The scenery outside the window turns faster than you imagined.',
    choices: [
      { label: 'Travel on a shoestring', hint: 'Many surprises await.' },
      { label: 'Take keepsake photos', hint: 'Keep both looks and memories.' },
      { label: 'Wander alone', hint: 'Free, but risky.' },
    ],
  },
  'young-startup': {
    title: 'Startup Impulse',
    text: 'You feel you can turn one idea into a whole world.',
    choices: [
      { label: 'Find partners', hint: 'Expand faster.' },
      { label: 'Start as a side project', hint: 'Keep risk manageable.' },
      { label: 'Go all in', hint: 'Very exciting.' },
    ],
  },
  'young-emptywallet': {
    title: 'Empty Wallet',
    text: 'Bills and desires knock on your door at the same time.',
    choices: [
      { label: 'Take gigs immediately', hint: 'Your body and will get squeezed.' },
      { label: 'Cut expenses hard', hint: 'Joy dips a little.' },
      { label: 'Borrow from friends', hint: 'Social costs rise.' },
    ],
  },
  'young-sideproject': {
    title: 'Side Project Launch',
    text: 'You turn your nights into a small product and wait for the world to answer.',
    choices: [
      { label: 'Polish it carefully', hint: 'The work becomes sturdier.' },
      { label: 'Launch quickly', hint: 'Let opportunity start moving.' },
      { label: 'Stay up chasing charts', hint: 'The numbers look good; your body objects.' },
    ],
  },
  'young-city-night': {
    title: 'Late Ride Home',
    text: "The last train's lights show everyone's fatigue with perfect fairness.",
    choices: [
      { label: 'Call home', hint: 'Distance shrinks through voice.' },
      { label: 'Review the day', hint: 'Experience settles in.' },
      { label: 'Buy a late snack', hint: 'Brief joy still works.' },
    ],
  },
  'middle-family': {
    title: 'Parent-Child Conflict',
    text: 'For the first time, you change from the cared-for one into the one who must explain.',
    choices: [
      { label: 'Sit down and talk', hint: 'Repair the relationship.' },
      { label: 'Cool down first', hint: 'Avoid an explosion.' },
      { label: 'Give in directly', hint: 'Swallow some grievance.' },
    ],
  },
  'middle-checkup': {
    title: 'Checkup Report',
    text: 'Numbers on paper start reminding you to stop staying up late.',
    choices: [
      { label: 'Start exercising', hint: 'The body rebounds.' },
      { label: 'Adjust your diet', hint: 'Slow progress still counts.' },
      { label: 'Pretend not to see it', hint: 'The problem will return.' },
    ],
  },
  'middle-turn': {
    title: 'Midlife Turn',
    text: 'You begin asking yourself again: what kind of life do you want?',
    choices: [
      { label: 'Learn a new skill', hint: 'Intellect rises.' },
      { label: 'Move to an easier role', hint: 'Joy becomes steadier.' },
      { label: 'Keep pushing through', hint: 'Resilience grows.' },
    ],
  },
  'middle-wedding': {
    title: "A Friend's Wedding",
    text: 'Someone says a lifetime vow out loud, and you suddenly go quiet.',
    choices: [
      { label: 'Give a toast', hint: 'Social warmth rises.' },
      { label: 'Cry quietly', hint: 'Let emotion out.' },
      { label: 'Drink until tipsy', hint: 'Lively, but loose.' },
    ],
  },
  'middle-crisis': {
    title: 'Project Crisis',
    text: "One mistake pulls at many people's livelihoods.",
    choices: [
      { label: 'Fix it overnight', hint: 'Your ability is noticed.' },
      { label: 'Coordinate help', hint: 'The team gets stronger.' },
      { label: 'Build a fallback plan', hint: 'Risk gets contained.' },
    ],
  },
  'middle-nightschool': {
    title: 'Night School Enrollment',
    text: 'Daytime belongs to work; night finally lets you study what you truly want.',
    choices: [
      { label: 'Attend seriously', hint: 'Intellect keeps rising.' },
      { label: 'Pick interesting classes', hint: 'Joy rises.' },
      { label: 'Slack after a few days', hint: 'Procrastination feels easy.' },
    ],
  },
  'middle-trip': {
    title: 'Family Trip',
    text: 'Put daily life down for a few days, and relationships loosen a little.',
    choices: [
      { label: 'Make an itinerary', hint: 'A strong sense of order.' },
      { label: 'Follow chance', hint: 'Luck gets a voice.' },
      { label: 'Handle photos', hint: 'Leave many memories.' },
    ],
  },
  'middle-parents': {
    title: "Parents' Checkup",
    text: 'You realize you have started reading reports for people older than you.',
    choices: [
      { label: 'Go to the follow-up', hint: 'Peace of mind matters more than efficiency.' },
      { label: 'Research the details', hint: 'Turn panic into a plan.' },
      { label: 'Hire care help', hint: 'Learn to share responsibility.' },
    ],
  },
  'middle-community': {
    title: 'Community Meeting',
    text: 'Small neighborhood matters can become a real experiment in governance.',
    choices: [
      { label: 'Chair the meeting', hint: 'You pull order back into the room.' },
      { label: 'Mediate the conflict', hint: 'Tempers cool down slowly.' },
      { label: 'Stay on the sidelines', hint: 'Avoid extra trouble.' },
    ],
  },
  'elder-retire': {
    title: 'Retirement Jog',
    text: 'Speed no longer matters; breathing becomes the reward.',
    choices: [
      { label: 'Keep morning runs', hint: 'Slow physical decline.' },
      { label: 'Just take walks', hint: 'Easy movement still counts.' },
      { label: 'Go with friends', hint: 'Companionship matters more.' },
    ],
  },
  'elder-grandkids': {
    title: 'Younger Family Visits',
    text: 'Someone treats your stories like legends.',
    choices: [
      { label: 'Tell old stories', hint: 'Memory becomes valuable.' },
      { label: 'Teach a few tricks', hint: 'Experience gets passed on.' },
      { label: 'Slip them pocket money', hint: 'Joy is straightforward.' },
    ],
  },
  'elder-dance': {
    title: 'Square Dance Lead',
    text: 'You stand at the front of the line, and rhythm comes back.',
    choices: [
      { label: 'Lead the beat', hint: 'Presence feels strong.' },
      { label: 'Follow and learn', hint: 'The body keeps moving.' },
      { label: 'Bring more people', hint: 'The social space expands.' },
    ],
  },
  'elder-friend': {
    title: 'Old Friend Reunion',
    text: 'A wrinkled face folds many years back into the present.',
    choices: [
      { label: 'Hug tightly', hint: 'Emotion fills the room.' },
      { label: 'Catch up', hint: 'More like grown adults.' },
      { label: 'Sit together in silence', hint: 'No explanation needed.' },
    ],
  },
  'elder-health': {
    title: 'Health Alert',
    text: 'Your body reminds you in a quieter way.',
    choices: [
      { label: 'Treat it seriously', hint: 'Your condition steadies.' },
      { label: 'Adjust your routine', hint: 'Repair slowly.' },
      { label: 'Keep forcing it', hint: 'Danger signs sharpen.' },
    ],
  },
  'elder-memoir': {
    title: 'Memoir',
    text: 'You start wanting to leave behind what you have lived.',
    choices: [
      { label: 'Write it down', hint: 'Intellect and joy settle in.' },
      { label: 'Record audio', hint: 'Your voice remains.' },
      { label: 'Sort old photos', hint: 'Memories become clearer.' },
    ],
  },
  'elder-volunteer': {
    title: 'Silver Volunteer Team',
    text: 'You give your newly free time to people who need it more.',
    choices: [
      { label: 'Sort supplies', hint: 'Your hands and feet still work well.' },
      { label: 'Teach phone basics', hint: 'Experience finds a new use.' },
      { label: 'Organize shifts', hint: 'The team gains an anchor.' },
    ],
  },
  'elder-lost-way': {
    title: 'Lost at Dusk',
    text: 'A familiar street corner turns strange, and you slowly stop walking.',
    choices: [
      { label: 'Share your location', hint: 'Admit that help is needed.' },
      { label: 'Walk back by memory', hint: 'Old experience still works.' },
      { label: 'Force your way around', hint: 'Refusing age has a price.' },
    ],
  },
  'elder-farewell': {
    title: 'Farewell Moment',
    text: 'You know the end is nearby, but panic no longer leads.',
    choices: [
      { label: 'Accept calmly', hint: 'It feels complete.' },
      { label: 'Look at the world once more', hint: 'Remember a little more light.' },
      { label: 'Leave a smile behind', hint: 'Still smiling at the end.' },
    ],
  },
  'child-shadow-puppet': {
    title: 'Shadow Puppet Theater',
    text: 'During a power outage, your hand shadows turn the wall into a stage.',
    choices: [
      { label: 'Tell a full story', hint: 'Imagination gains structure.' },
      { label: 'Make family laugh', hint: 'The room feels bright again.' },
      { label: 'Practice late at night', hint: 'Obsession costs some strength.' },
    ],
  },
  'child-science-fair': {
    title: 'Little Science Booth',
    text: 'You build a crooked device from cardboard, bulbs, and batteries.',
    choices: [
      { label: 'Explain carefully', hint: 'Expression and understanding rise together.' },
      { label: 'Improve it on site', hint: 'Messy, but effective.' },
      { label: 'Let classmates try it', hint: 'Excitement matters more than prizes.' },
    ],
  },
  'child-neighbor-grandma': {
    title: "Neighbor Grandma's Lunchbox",
    text: 'On the way home from school, the neighbor grandma presses a warm lunchbox into your hands.',
    choices: [
      { label: 'Thank her properly', hint: 'Being cared for feels steady.' },
      { label: 'Carry groceries for her', hint: 'A small body can still help.' },
      { label: 'Give her a drawing', hint: 'Clumsy, but sincere.' },
    ],
  },
  'child-treehouse': {
    title: 'Treehouse Hideout',
    text: 'A few boards and a rope become your high little kingdom.',
    choices: [
      { label: 'Handle the building', hint: 'Body and hands both train.' },
      { label: 'Make the rules', hint: 'The small team gains order.' },
      { label: 'Invite new friends', hint: 'The base gets livelier.' },
    ],
  },
  'child-lost-ticket': {
    title: 'Lost Movie Ticket',
    text: 'The movie ticket in your pocket disappears, leaving expectation hanging in the air.',
    choices: [
      { label: 'Search the route', hint: 'Patience creates a chance.' },
      { label: 'Tell family honestly', hint: 'Disappointment does not become blame.' },
      { label: 'Pretend nothing happened', hint: 'Your mood quietly worsens.' },
    ],
  },
  'child-comet-wish': {
    title: 'Comet Wish',
    text: 'A long-tailed light crosses the night sky, as if passing your window on purpose.',
    choices: [
      { label: 'Make a grand wish', hint: 'A kind of courage lights up.' },
      { label: 'Wish family safety', hint: 'Gentleness stays in your heart.' },
      { label: 'Draw it down', hint: 'One moment becomes a lasting memory.' },
    ],
  },
  'teen-debate-final': {
    title: 'Debate Final',
    text: 'Under the spotlight, every sentence feels like a chess piece needing an exact landing.',
    choices: [
      { label: 'Attack head-on', hint: 'Your logic turns sharp.' },
      { label: 'Ask a sudden question', hint: 'Momentum rises at once.' },
      { label: 'Review afterward', hint: 'Win or lose, it becomes experience.' },
    ],
  },
  'teen-secret-club': {
    title: 'Secret Club',
    text: 'A few people exchange passwords in an old classroom, seriously rehearsing youth.',
    choices: [
      { label: 'Join the planning', hint: 'Organization ability appears.' },
      { label: 'Make the posters', hint: 'Your taste gets noticed.' },
      { label: 'Keep some distance', hint: 'Curiosity stays controlled.' },
    ],
  },
  'teen-dream-college': {
    title: 'Dream School Brochure',
    text: 'A few thin pages make the future feel both near and far.',
    choices: [
      { label: 'Pin it above the desk', hint: 'The goal starts working on you.' },
      { label: 'Turn it into a plan', hint: 'Ambition becomes concrete.' },
      { label: 'Daydream for a day', hint: 'Joy arrives quickly.' },
    ],
  },
  'teen-street-performance': {
    title: 'Street Performance',
    text: 'A temporary stage outside the mall is missing one person, and you are pushed onto it.',
    choices: [
      { label: 'Perform anyway', hint: 'After embarrassment comes growth.' },
      { label: 'Bring the crowd in', hint: 'You light up the mood.' },
      { label: 'Retreat backstage', hint: 'Safe, but regretful.' },
    ],
  },
  'teen-code-night': {
    title: 'Coding Through the Night',
    text: 'For the first time, the characters on screen truly understand what you mean.',
    choices: [
      { label: 'Keep optimizing', hint: 'Your mind lights up.' },
      { label: 'Send it to friends', hint: 'Feedback becomes real.' },
      { label: 'Work until dawn', hint: 'Achievement and exhaustion arrive together.' },
    ],
  },
  'teen-rescue-rain': {
    title: 'Rainstorm Rescue',
    text: 'A sudden storm traps many people, and you happen to have spare rain gear.',
    choices: [
      { label: 'Share with strangers', hint: 'Kindness spreads outward.' },
      { label: 'Walk a classmate home', hint: 'The relationship grows closer.' },
      { label: 'Dash home alone', hint: 'Messy, but fast.' },
    ],
  },
  'young-viral-post': {
    title: 'Viral Post',
    text: 'A casual paragraph you write gets shared far beyond people you know.',
    choices: [
      { label: 'Keep posting', hint: 'Expression gets rewarded.' },
      { label: 'Respond carefully', hint: 'Attention does not rush your head.' },
      { label: 'Accept invitations', hint: 'Opportunity comes with risk.' },
    ],
  },
  'young-lottery-ticket': {
    title: 'Winning Ticket',
    text: 'The convenience store owner checks the numbers again and again, then looks up at you for a long time.',
    choices: [
      { label: 'Save it quietly', hint: 'Good luck is held steady.' },
      { label: 'Take family traveling', hint: 'Money turns into bright memories.' },
      { label: 'Invest in your dream', hint: 'Fate moves onto a fast road.' },
    ],
  },
  'young-research-breakthrough': {
    title: 'Research Breakthrough',
    text: 'You stare at the data for a long time and suddenly find the pattern hiding inside.',
    choices: [
      { label: 'Write a paper', hint: 'The result becomes fixed.' },
      { label: 'Share it openly', hint: 'Influence spreads.' },
      { label: 'Dig deeper', hint: 'Focus consumes the body.' },
    ],
  },
  'young-mentor': {
    title: 'Timely Mentor',
    text: 'In an ordinary conversation, someone helps clean the signposts on your road.',
    choices: [
      { label: 'Ask seriously', hint: 'Experience saves detours.' },
      { label: 'Act immediately', hint: 'The chance gets caught.' },
      { label: 'Keep in touch', hint: 'Connections slowly form.' },
    ],
  },
  'young-marathon': {
    title: 'City Marathon',
    text: 'You run forward in the crowd, hearing only heartbeat and footsteps.',
    choices: [
      { label: 'Finish the whole race', hint: 'Your body remembers persistence.' },
      { label: 'Run at your pace', hint: 'No need to force a hero scene.' },
      { label: 'Cross with a friend', hint: 'Companionship matters beyond winning.' },
    ],
  },
  'young-broken-heart': {
    title: 'Long Night After Love',
    text: 'A message stops on the screen, and the night suddenly becomes very long.',
    choices: [
      { label: 'Cry properly', hint: 'Emotion slowly drains away.' },
      { label: 'Have tea with friends', hint: 'Someone catches you.' },
      { label: 'Throw yourself into work', hint: 'Busy days cover the pain.' },
    ],
  },
  'young-housewarming': {
    title: 'First Light at Home',
    text: 'The room is still empty, but when the light turns on, you feel you have landed somewhere.',
    choices: [
      { label: 'Decorate slowly', hint: 'Life gains texture.' },
      { label: 'Invite friends over', hint: 'The room gains voices.' },
      { label: 'Plan the budget first', hint: 'Stabilize long-term life.' },
    ],
  },
  'young-overseas-offer': {
    title: 'Overseas Offer',
    text: 'One email connects you to a city you do not know.',
    choices: [
      { label: 'Accept the offer', hint: 'Your view opens wider.' },
      { label: 'Negotiate carefully', hint: 'Maturity creates room.' },
      { label: 'Stay where you are', hint: 'Stability has value too.' },
    ],
  },
  'middle-book-published': {
    title: 'Book Published',
    text: 'You hand years of accumulation to the printing press, and the pages return smelling new.',
    choices: [
      { label: 'Host a sharing event', hint: 'Being understood is a major reward.' },
      { label: 'Start the next book', hint: 'The passion has not cooled.' },
      { label: 'Send it to old friends', hint: 'Time gains an echo.' },
    ],
  },
  'middle-old-letter': {
    title: 'Reading an Old Letter',
    text: 'Deep in a drawer, you find an old letter with yellowed edges.',
    choices: [
      { label: 'Reply to the past', hint: 'Something inside gets sorted.' },
      { label: 'Save a photo', hint: 'Memory gains another backup.' },
      { label: 'Contact the writer', hint: 'An old bond lights up again.' },
    ],
  },
  'middle-career-award': {
    title: 'Career Medal',
    text: 'When your name is read on stage, you suddenly remember many unseen nights.',
    choices: [
      { label: 'Give thanks on stage', hint: 'The light reaches you.' },
      { label: 'Thank the team', hint: 'Share the honor with more people.' },
      { label: 'Accept quietly', hint: 'You feel steady inside.' },
    ],
  },
  'middle-market-crash': {
    title: 'Market Freeze',
    text: 'Messages pop up one after another, and many plans suddenly need recalculation.',
    choices: [
      { label: 'Cut expenses', hint: 'Keep the boat steady first.' },
      { label: 'Find a new path', hint: 'Pressure can still hide opportunity.' },
      { label: 'Force the old plan', hint: 'The cost becomes obvious.' },
    ],
  },
  'middle-second-spring': {
    title: 'Second Spring',
    text: 'Age has not turned off affection; it only makes it arrive more quietly.',
    choices: [
      { label: 'Move closer seriously', hint: 'Gentleness grows again.' },
      { label: 'Keep proper distance', hint: 'Cherish it with restraint.' },
      { label: 'Write the feelings down', hint: 'Emotion finds an exit.' },
    ],
  },
  'middle-quiet-surgery': {
    title: 'Minor Surgery',
    text: 'The hospital window is bright, and you seriously press pause for yourself for the first time.',
    choices: [
      { label: 'Recover properly', hint: 'The body returns to track.' },
      { label: 'Let family help', hint: 'Being cared for is not weakness.' },
      { label: 'Rush back to work', hint: 'Recovery gets interrupted.' },
    ],
  },
  'middle-mentor-young': {
    title: 'Mentoring a Newcomer',
    text: 'The younger person has many questions, and you discover that you now have answers.',
    choices: [
      { label: 'Explain patiently', hint: 'Experience gets passed down.' },
      { label: 'Let them try', hint: 'Trust can grow ability.' },
      { label: 'Do it for them', hint: 'Efficient, but tiring.' },
    ],
  },
  'elder-aurora-trip': {
    title: 'Aurora Journey',
    text: 'At the end of the snowfield, a green curtain of light slowly opens across the sky.',
    choices: [
      { label: 'Watch quietly', hint: 'Peace reaches a deep place.' },
      { label: 'Send photos to family', hint: 'The miracle is shared.' },
      { label: 'Make a final wish', hint: 'Good luck falls like snow.' },
    ],
  },
  'elder-garden-harvest': {
    title: 'Garden Harvest',
    text: 'What you planted finally fills the basket, and the smell of soil carries sweetness.',
    choices: [
      { label: 'Share with neighbors', hint: 'Harvest becomes relationship.' },
      { label: 'Preserve it slowly', hint: 'Days get stored away.' },
      { label: 'Keep turning soil', hint: 'The body still wants to move.' },
    ],
  },
  'elder-final-class': {
    title: 'Final Class',
    text: 'You are invited back to teach a class, facing people much younger than you.',
    choices: [
      { label: 'Tell real experiences', hint: 'Experience lands harder than advice.' },
      { label: 'Answer questions', hint: 'Your thinking stays clear.' },
      { label: 'Leave contact info', hint: 'The connection stays open.' },
    ],
  },
  'elder-antique-discovery': {
    title: 'Old Object Appraisal',
    text: 'An old object kept at home for years is studied very carefully by an appraiser.',
    choices: [
      { label: 'Leave it to descendants', hint: 'Value becomes inheritance.' },
      { label: 'Donate it to a museum', hint: 'The story is seen by more people.' },
      { label: 'Sell it for comfort', hint: 'Reality needs care too.' },
    ],
  },
  'elder-pacemaker': {
    title: 'Heartbeat Device',
    text: 'A small machine takes over part of the rhythm, and you relearn trust in your body.',
    choices: [
      { label: 'Follow medical advice', hint: 'The rhythm slowly steadies.' },
      { label: 'Track daily condition', hint: 'Carefulness brings security.' },
      { label: 'Skip some checkups', hint: 'Risk hides inside convenience.' },
    ],
  },
  'elder-heritage-foundation': {
    title: 'Small Legacy Fund',
    text: 'You give part of your savings to the future and ask it to help younger people.',
    choices: [
      { label: 'Support students', hint: 'Hope gets passed on.' },
      { label: 'Support the community', hint: 'The nearby world improves.' },
      { label: 'Stay anonymous', hint: 'Being unseen still feels satisfying.' },
    ],
  },
  'young-office-crush': {
    title: 'Heartbeat in the Elevator',
    text: 'In the morning elevator, you and that familiar coworker press the same floor button.',
    choices: [
      { label: 'Start a chat', hint: 'The relationship gets an opening.' },
      { label: 'Just nod and smile', hint: 'Restrained and proper.' },
      { label: 'Pretend to check your phone', hint: 'The heartbeat stays hidden.' },
    ],
  },
  'young-deadline-date': {
    title: 'Deadline Date Clash',
    text: 'A project deadline and an important date land on the same night.',
    choices: [
      { label: 'Deliver first, then go', hint: 'Tiring, but steady.' },
      { label: 'Honestly reschedule', hint: 'Honesty protects trust.' },
      { label: 'Rush both sides', hint: 'Thrilling, but messy.' },
    ],
  },
  'young-client-dinner': {
    title: 'Ex at the Client Dinner',
    text: 'As dinner begins, you notice someone once close sitting with the client team.',
    choices: [
      { label: 'Keep it professional', hint: 'Maturity holds down the awkwardness.' },
      { label: 'Talk after dinner', hint: 'Old feelings open slightly.' },
      { label: 'Leave early with an excuse', hint: 'The scene stays stable, but your mood does not.' },
    ],
  },
  'young-shared-umbrella': {
    title: 'One Umbrella After Overtime',
    text: 'Rain pours outside the office, leaving one umbrella and a walk of awkward length.',
    choices: [
      { label: 'Share the umbrella', hint: 'The distance suddenly shrinks.' },
      { label: 'Give them the umbrella', hint: 'Graceful and kind.' },
      { label: 'Run into the rain', hint: 'Messy, but stylish.' },
    ],
  },
  'young-promotion-or-love': {
    title: 'Promotion and Confession',
    text: 'On the same day, you receive a major promotion chance and a confession that needs an answer now.',
    choices: [
      { label: 'Hold both seriously', hint: 'Life suddenly accelerates.' },
      { label: 'Protect the career first', hint: 'Ambition wins this round.' },
      { label: 'Run toward that person', hint: 'Feeling beats every calculation.' },
    ],
  },
  'young-secret-office-romance': {
    title: 'Secret Office Romance',
    text: 'You hide affection between meeting notes and coffee cups.',
    choices: [
      { label: 'Keep it quiet', hint: 'Sweetness is preserved carefully.' },
      { label: 'Make it public', hint: 'Pressure and blessings arrive together.' },
      { label: 'Pause the closeness', hint: 'Reason hurts a little.' },
    ],
  },
  'young-startup-couple': {
    title: 'Startup Couple',
    text: 'You write love and business plans on the same whiteboard.',
    choices: [
      { label: 'Define clear roles', hint: 'Both love and project steady up.' },
      { label: 'Charge on passion', hint: 'The fire is strong and costly.' },
      { label: 'Keep it as a side project', hint: 'Slower can last longer.' },
    ],
  },
  'young-transfer-lover': {
    title: 'Transfer Order',
    text: 'One transfer order ties career growth to a long-distance relationship.',
    choices: [
      { label: 'Accept the transfer', hint: 'Your view widens and longing lengthens.' },
      { label: 'Ask to stay', hint: 'You choose the person in front of you.' },
      { label: 'Agree to revisit in six months', hint: 'Leave room for the future.' },
    ],
  },
  'young-interview-ring': {
    title: 'Ring Before the Interview',
    text: 'Ten minutes before the final interview, your partner sends a ring photo and asks if you like it.',
    choices: [
      { label: 'Smile and say yes', hint: 'Your heart gains another layer of courage.' },
      { label: 'Focus on the interview first', hint: 'Push emotion back onto track.' },
      { label: 'Go speechless from nerves', hint: 'Happiness can disrupt performance too.' },
    ],
  },
  'young-coworker-farewell': {
    title: 'Farewell Drinks',
    text: 'The person you never confessed to will leave this building after tonight.',
    choices: [
      { label: 'Finally say it', hint: 'Regret gets stopped in time.' },
      { label: 'Offer only blessings', hint: 'Kindness stops at the right place.' },
      { label: 'Drink too much', hint: 'The truth comes out too messily.' },
    ],
  },
  'middle-mortgage-storm': {
    title: 'Mortgage Storm',
    text: 'Income suddenly shrinks, but the mortgage date keeps coming.',
    choices: [
      { label: 'Rebuild the budget', hint: 'Stabilize life first.' },
      { label: 'Tell the family plainly', hint: 'The pressure gets carried together.' },
      { label: 'Patch one hole with another', hint: 'You breathe briefly, but risk grows.' },
    ],
  },
  'middle-parent-dementia': {
    title: 'Father Lost in the City',
    text: 'The call says your father has not come home on time, and your heart drops.',
    choices: [
      { label: 'Call police and search', hint: 'Panic becomes action.' },
      { label: 'Mobilize relatives and friends', hint: 'Your network catches the crisis.' },
      { label: 'Lose sleep in guilt', hint: 'Love turns into exhaustion.' },
    ],
  },
  'middle-teen-rebellion': {
    title: 'Child Out All Night',
    text: 'At two in the morning, your child’s room is empty and the phone goes unanswered.',
    choices: [
      { label: 'Calmly contact classmates', hint: 'Methods help more than anger.' },
      { label: 'Go out searching', hint: 'Your body runs with your heart.' },
      { label: 'Argue after they return', hint: 'Fear turns into hurtful words.' },
    ],
  },
  'middle-marriage-freeze': {
    title: 'Marriage Cold War',
    text: 'Only dishes sound at the table, and both of you know today is not the real issue.',
    choices: [
      { label: 'Schedule a real talk', hint: 'The ice starts loosening.' },
      { label: 'Do chores together', hint: 'Start repairing from small things.' },
      { label: 'Stay silent', hint: 'Quiet can harden.' },
    ],
  },
  'middle-hospital-consent': {
    title: 'Surgery Consent Form',
    text: 'The corridor lights are painfully white as the doctor slides a consent form toward you.',
    choices: [
      { label: 'Sign and wait outside', hint: 'Fear is pressed into responsibility.' },
      { label: 'Seek a second opinion', hint: 'Reason wins back some control.' },
      { label: 'Break down, then stand up', hint: 'Life forces hard bone to grow.' },
    ],
  },
  'middle-family-business-debt': {
    title: 'Relative in Debt',
    text: 'A relative you barely contact arrives and asks for a large loan.',
    choices: [
      { label: 'Lend only what you can bear', hint: 'Kindness stays within boundaries.' },
      { label: 'Help find work', hint: 'Harder than giving money.' },
      { label: 'Lend it all anyway', hint: 'Obligation is expensive.' },
    ],
  },
  'middle-school-fee': {
    title: 'School Choice Bill',
    text: 'A tuition list sits on the table, carrying the whole family’s expectations.',
    choices: [
      { label: 'Stay within means', hint: 'Do not let the future crush the present.' },
      { label: 'Discuss it with the child', hint: 'The choice becomes shared work.' },
      { label: 'Work extra hours', hint: 'Income starts chasing the bill.' },
    ],
  },
  'middle-sibling-inheritance': {
    title: 'Inheritance Split',
    text: 'Family sits at one table, while numbers reveal everyone clearly.',
    choices: [
      { label: 'Follow the rules', hint: 'Clarity reduces resentment.' },
      { label: 'Yield a little', hint: 'The relationship weighs more than the share.' },
      { label: 'Argue your case', hint: 'You hold your boundary.' },
    ],
  },
  'middle-job-loss-at-home': {
    title: 'Dinner After Job Loss',
    text: 'You bring news of layoffs home; the soup is warm, but words are hard.',
    choices: [
      { label: 'Say it clearly', hint: 'Home is not only for good news.' },
      { label: 'Send resumes first', hint: 'Action presses down panic.' },
      { label: 'Hide it for a few days', hint: 'Pressure ferments alone.' },
    ],
  },
  'middle-caregiver-burnout': {
    title: 'Caregiver Burnout',
    text: 'Children, parents, and work all call for you, and you realize your own battery is nearly empty.',
    choices: [
      { label: 'Ask family to share it', hint: 'Responsibility finally gets divided.' },
      { label: 'Hire professional help', hint: 'Efficiency saves back some life.' },
      { label: 'Keep carrying it alone', hint: 'You are strong, and truly tired.' },
    ],
  },
  'elder-retirement-watch': {
    title: 'Retirement Watch',
    text: 'The commemorative watch in the drawer stops at an afternoon, and you remember your last clock-out.',
    choices: [
      { label: 'Wind it again', hint: 'Time starts moving softly.' },
      { label: 'Tell younger family', hint: 'Old work becomes a story.' },
      { label: 'Put it back', hint: 'Some chapters are complete.' },
    ],
  },
  'elder-old-badge': {
    title: 'Old Work Badge',
    text: 'The plastic case has yellowed, and the photo still shows your younger urgency.',
    choices: [
      { label: 'Clean and keep it', hint: 'Youth is treated seriously.' },
      { label: 'Open the old colleague chat', hint: 'Names light up one by one.' },
      { label: 'Laugh at your old self', hint: 'Make peace with the past lightly.' },
    ],
  },
  'elder-company-reunion': {
    title: 'Old Colleague Reunion',
    text: 'Old workplace nicknames are called again, and you almost feel unretired.',
    choices: [
      { label: 'Sit at the main table', hint: 'Connections regain warmth.' },
      { label: 'Listen to everyone', hint: 'An era flows through each person.' },
      { label: 'Go home early', hint: 'Noise can be tiring too.' },
    ],
  },
  'elder-empty-office': {
    title: 'Return to the Empty Office',
    text: 'The old office building is about to be demolished, and years echo from the empty desk.',
    choices: [
      { label: 'Take one last photo', hint: 'Memory gains coordinates.' },
      { label: 'Take an old pen', hint: 'A small object feels heavy.' },
      { label: 'Say goodbye silently', hint: 'A door closes inside.' },
    ],
  },
  'elder-apprentice-visit': {
    title: 'Apprentice Visit',
    text: 'Someone you once trained by hand now stands at your door with gifts.',
    choices: [
      { label: 'Keep them for dinner', hint: 'Legacy becomes concrete.' },
      { label: 'Keep giving advice', hint: 'Experience has not expired.' },
      { label: 'Just talk about life', hint: 'Titles step back; affection remains.' },
    ],
  },
  'elder-farewell-speech-video': {
    title: 'Late Retirement Speech',
    text: 'Years later, a lost retirement speech video is found, showing you with red eyes on screen.',
    choices: [
      { label: 'Watch it with family', hint: 'The weight of a life is gently caught.' },
      { label: 'Send it to old colleagues', hint: 'A sleeping era speaks again.' },
      { label: 'Watch it alone many times', hint: 'Tears polish the memory bright.' },
    ],
  },
  'elder-first-pension': {
    title: 'First Pension Payment',
    text: 'A message announces the payment, and you remember many mornings of arriving on time.',
    choices: [
      { label: 'Treat family to dinner', hint: 'Hard work becomes a warm table.' },
      { label: 'Put it in savings', hint: 'Security feels concrete.' },
      { label: 'Buy something long wanted', hint: 'The reward finally lands on you.' },
    ],
  },
  'elder-retired-craft': {
    title: 'Craft After Retirement',
    text: 'Without reports and meetings, you slowly recover an old craft.',
    choices: [
      { label: 'Show neighbors', hint: 'The craft is needed again.' },
      { label: 'Teach children', hint: 'An old skill gains a new owner.' },
      { label: 'Work quietly alone', hint: 'Silence can still feel full.' },
    ],
  },
  'elder-morning-bus-route': {
    title: 'Morning Bus Route',
    text: 'You board the old commuter bus again, except this time there is no rush.',
    choices: [
      { label: 'Ride to the end', hint: 'The city slowly opens old pages.' },
      { label: 'Get off and walk', hint: 'Body and memory move together.' },
      { label: 'Send your partner a photo', hint: 'Daily life gains a small echo.' },
    ],
  },
  'elder-archive-box': {
    title: 'Archive Box',
    text: 'A box of old certificates and awards is brought out, every speck of dust full of years.',
    choices: [
      { label: 'Sort by year', hint: 'A life gets reordered.' },
      { label: 'Frame a few', hint: 'Honor does not always need hiding.' },
      { label: 'Donate them to the workplace display', hint: 'Personal memory joins a larger story.' },
    ],
  },
}

export function localizeBirthplace(value: string, locale: Locale) {
  return locale === 'zh' ? value : BIRTHPLACE_LABELS[value] ?? value
}

export function localizeFamily(value: string, locale: Locale) {
  return locale === 'zh' ? value : FAMILY_LABELS[value] ?? value
}

export function localizeTalent(value: string, locale: Locale) {
  if (locale === 'zh') {
    for (const [source, translated] of Object.entries(STAT_TYPE_LABELS)) {
      if (value === `${translated}-type`) {
        return `${source}型`
      }
    }
    return value
  }
  for (const [source, translated] of Object.entries(STAT_TYPE_LABELS)) {
    if (value === `${source}型` || value === `${translated}-type`) {
      return `${translated}-type`
    }
  }
  return value
}

export function localizeRank(value: string, locale: Locale) {
  return locale === 'zh' ? value : RANK_LABELS[value] ?? value
}

export function localizeCause(value: string, locale: Locale) {
  return locale === 'zh' ? value : CAUSE_LABELS[value] ?? value
}

export function localizeStage(stage: LifeStage, locale: Locale) {
  return STAGE_LABELS[locale][stage]
}

export function localizeEventTitle(id: string, fallback: string, locale: Locale) {
  return locale === 'zh' ? fallback : EVENT_TRANSLATIONS[id]?.title ?? FIXED_HISTORY_LABELS[id]?.title ?? fallback
}

export function localizeEventText(id: string, fallback: string, locale: Locale) {
  if (locale === 'zh') {
    return fallback
  }
  if (id === 'birth') {
    const match = fallback.match(/^出生在(.+)，来自(.+)。(你带着前世残响出生。|你干干净净地来到这里。) 天赋更偏向(.+)。$/)
    if (match) {
      const legacy = match[3] === '你带着前世残响出生。'
        ? 'You are born with echoes from a past life.'
        : 'You arrive with a clean first page.'
      return `Born in ${localizeBirthplace(match[1], locale)}, into a ${localizeFamily(match[2], locale)}. ${legacy} Your talent leans toward ${localizeTalent(match[4], locale)}.`
    }
  }
  if (id === 'death') {
    const match = fallback.match(/^你在(\d+)岁时结束这段人生，原因是(.+)。$/)
    if (match) {
      return `Your life ends at age ${match[1]} because of ${localizeCause(match[2], locale)}.`
    }
  }
  return EVENT_TRANSLATIONS[id]?.text ?? FIXED_HISTORY_LABELS[id]?.text ?? fallback
}

export function localizeEventChoice(id: string, index: number, label: string, hint: string, locale: Locale) {
  const choice = EVENT_TRANSLATIONS[id]?.choices[index]
  return {
    label: locale === 'zh' ? label : choice?.label ?? label,
    hint: locale === 'zh' ? hint : choice?.hint ?? hint,
  }
}

export function localizeChoiceLabel(id: string, label: string | undefined, locale: Locale) {
  if (!label) {
    return label
  }
  const legacy = LEGACY_CHOICE_LABELS[id]?.[label]?.[locale]
  if (legacy) {
    return legacy
  }
  if (locale === 'zh') {
    return label
  }
  const fixedLabels: Record<string, Record<string, string>> = {
    birth: { 出生: 'Born' },
    rebirth: { 重开: 'Restart' },
    death: { 结算: 'Summary' },
  }
  const fixed = fixedLabels[id]?.[label]
  if (fixed) {
    return fixed
  }
  if (id === 'career-choice') {
    const career = CAREERS.find((item) => item.name === label)
    if (career) {
      return career.nameEn
    }
  }
  const event = EVENT_POOL.find((item) => item.id === id)
  const index = event?.choices.findIndex((choice) => choice.label === label) ?? -1
  const translated = EVENT_TRANSLATIONS[id]?.choices[index]?.label
  if (translated) {
    return translated
  }
  return label
}

export function statTypeFromKey(key: StatKey, locale: Locale) {
  const labels: Record<Locale, Record<StatKey, string>> = {
    zh: {
      appearance: '颜值型',
      intelligence: '智力型',
      physique: '体魄型',
      luck: '运气型',
      happiness: '幸福型',
    },
    en: {
      appearance: 'Looks-type',
      intelligence: 'Intellect-type',
      physique: 'Body-type',
      luck: 'Luck-type',
      happiness: 'Joy-type',
    },
  }
  return labels[locale][key]
}
