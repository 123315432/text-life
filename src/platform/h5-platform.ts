type H5AdCallbacks = {
  onPause?: () => void
  onResume?: () => void
}

type PokiSdk = {
  init?: () => Promise<void> | void
  gameLoadingFinished?: () => void
  gameplayStart?: () => void
  gameplayStop?: () => void
  commercialBreak?: () => Promise<void> | void
}

type GameDistributionEvent = {
  name?: string
}

type GameDistributionSdk = {
  showAd?: (adType?: string) => Promise<void> | void
}

declare global {
  interface Window {
    PokiSDK?: PokiSdk
    gdsdk?: GameDistributionSdk
    GD_OPTIONS?: {
      gameId: string
      onEvent?: (event: GameDistributionEvent) => void
    }
    Capacitor?: {
      isNativePlatform?: () => boolean
    }
  }
}

const POKI_SDK_URL = 'https://game-cdn.poki.com/scripts/v2/poki-sdk.js'
const GAMEDISTRIBUTION_SDK_URL = 'https://html5.api.gamedistribution.com/main.min.js'
const SCRIPT_LOAD_TIMEOUT_MS = 2500
const POKI_INIT_TIMEOUT_MS = 3000
const GAMEDISTRIBUTION_AD_CALLBACK_TTL_MS = 30000

let initPromise: Promise<void> | null = null
let pokiReady = false
let gameDistributionReady = false
let loadingFinished = false
let desiredLoadingFinished = false
let desiredGameplay = false
let gameplayActive = false
let currentAdCallbacks: H5AdCallbacks | null = null
let currentAdTimer = 0
let currentAdPaused = false

function safeCall(callback?: () => void) {
  try {
    callback?.()
  } catch {
    // External SDK hooks must never break the game shell.
  }
}

function safeSdkCall(callback: () => Promise<void> | void): Promise<void> {
  try {
    return Promise.resolve(callback()).catch(() => undefined)
  } catch {
    return Promise.resolve()
  }
}

function withTimeout(callback: () => Promise<void> | void, timeoutMs: number): Promise<void> {
  return new Promise((resolve) => {
    const timer = window.setTimeout(resolve, timeoutMs)
    safeSdkCall(callback).then(() => {
      window.clearTimeout(timer)
      resolve()
    })
  })
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`)
    if (existing) {
      resolve()
      return
    }
    const script = document.createElement('script')
    const timer = window.setTimeout(resolve, SCRIPT_LOAD_TIMEOUT_MS)
    script.src = src
    script.async = true
    script.onload = () => {
      window.clearTimeout(timer)
      resolve()
    }
    script.onerror = () => {
      window.clearTimeout(timer)
      resolve()
    }
    document.head.appendChild(script)
  })
}

function isNativeApp() {
  try {
    return window.Capacitor?.isNativePlatform?.() === true
  } catch {
    return false
  }
}

function shouldTryPoki() {
  if (window.PokiSDK) {
    return true
  }
  if (isNativeApp()) {
    return false
  }
  const marker = `${window.location.host} ${window.location.search} ${document.referrer}`.toLowerCase()
  return marker.includes('poki')
}

function handleGameDistributionEvent(event: GameDistributionEvent) {
  if (event.name === 'SDK_GAME_PAUSE') {
    currentAdPaused = true
    safeCall(currentAdCallbacks?.onPause)
    return
  }
  if (event.name === 'SDK_GAME_START') {
    currentAdPaused = false
    safeCall(currentAdCallbacks?.onResume)
    clearCurrentAdCallbacks()
  }
}

function clearCurrentAdCallbacks() {
  window.clearTimeout(currentAdTimer)
  currentAdTimer = 0
  currentAdCallbacks = null
  currentAdPaused = false
}

function armCurrentAdTimeout() {
  window.clearTimeout(currentAdTimer)
  currentAdTimer = window.setTimeout(finishCurrentAdWithResume, GAMEDISTRIBUTION_AD_CALLBACK_TTL_MS)
}

function finishCurrentAdWithResume() {
  if (currentAdPaused) safeCall(currentAdCallbacks?.onResume)
  clearCurrentAdCallbacks()
}

async function initPoki() {
  if (!shouldTryPoki()) {
    return
  }
  if (!window.PokiSDK) {
    await loadScript(POKI_SDK_URL)
  }
  if (!window.PokiSDK) {
    return
  }
  pokiReady = true
  await withTimeout(() => window.PokiSDK?.init?.(), POKI_INIT_TIMEOUT_MS)
  applyLoadingState()
  applyGameplayState()
}

async function initGameDistribution() {
  if (isNativeApp()) {
    return
  }
  const gameId = import.meta.env.VITE_GAMEDISTRIBUTION_GAME_ID
  if (gameId) {
    window.GD_OPTIONS = {
      gameId,
      onEvent: handleGameDistributionEvent,
    }
  }
  if (window.gdsdk) {
    window.GD_OPTIONS = {
      gameId: String(window.GD_OPTIONS?.gameId || gameId || ''),
      onEvent: handleGameDistributionEvent,
    }
  }
  if (!window.gdsdk && gameId) {
    await loadScript(GAMEDISTRIBUTION_SDK_URL)
  }
  gameDistributionReady = Boolean(window.gdsdk)
}

export function initH5Platform(): Promise<void> {
  if (!initPromise) {
    initPromise = Promise.allSettled([initPoki(), initGameDistribution()]).then(() => undefined)
  }
  return initPromise
}

export function h5LoadingFinished() {
  desiredLoadingFinished = true
  applyLoadingState()
  applyGameplayState()
}

export function h5GameplayStart() {
  desiredGameplay = true
  applyGameplayState()
}

export function h5GameplayStop() {
  desiredGameplay = false
  applyGameplayState()
}

function applyLoadingState() {
  if (!desiredLoadingFinished || loadingFinished || !pokiReady) return
  loadingFinished = true
  void safeSdkCall(() => window.PokiSDK?.gameLoadingFinished?.())
}

function applyGameplayState() {
  if (!loadingFinished || desiredGameplay === gameplayActive) return
  gameplayActive = desiredGameplay
  if (desiredGameplay && pokiReady) {
    void safeSdkCall(() => window.PokiSDK?.gameplayStart?.())
  } else if (pokiReady) {
    void safeSdkCall(() => window.PokiSDK?.gameplayStop?.())
  }
}

export async function h5CommercialBreak(options: H5AdCallbacks = {}) {
  if (pokiReady && window.PokiSDK?.commercialBreak) {
    safeCall(options.onPause)
    await safeSdkCall(() => window.PokiSDK?.commercialBreak?.())
    safeCall(options.onResume)
    return
  }
  if (!gameDistributionReady || !window.gdsdk?.showAd) {
    return
  }
  currentAdCallbacks = options
  currentAdPaused = false
  armCurrentAdTimeout()
  await safeSdkCall(() => window.gdsdk?.showAd?.('interstitial'))
  if (currentAdCallbacks === options) finishCurrentAdWithResume()
}
