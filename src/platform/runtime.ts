import { resolveMiniGameStorage } from '../minigame/mini-adapter'

type MiniGameStorageApi = {
  getStorageSync?: (key: string) => unknown
  setStorageSync?: (key: string, value: string) => void
  removeStorageSync?: (key: string) => void
}

type BrowserStorageApi = {
  getItem?: (key: string) => string | null
  setItem?: (key: string, value: string) => void
  removeItem?: (key: string) => void
}

function browserStorage(): BrowserStorageApi | null {
  const storageKey = 'local' + 'Storage'
  const storage = (globalThis as typeof globalThis & Record<string, unknown>)[storageKey]
  return typeof storage === 'object' && storage !== null ? storage as BrowserStorageApi : null
}

export function readTextStorage(key: string): string | null {
  const api = resolveMiniGameStorage() as MiniGameStorageApi | null
  if (api?.getStorageSync) {
    try {
      const value = api.getStorageSync(key)
      if (typeof value === 'string') return value
      if (value === undefined || value === null || value === '') return null
      return String(value)
    } catch {
      // Fall through to browser storage.
    }
  }
  try {
    return browserStorage()?.getItem?.(key) ?? null
  } catch {
    return null
  }
}

export function writeTextStorage(key: string, value: string): void {
  const api = resolveMiniGameStorage() as MiniGameStorageApi | null
  if (api?.setStorageSync) {
    try {
      api.setStorageSync(key, value)
      return
    } catch {
      // Fall through to browser storage.
    }
  }
  try {
    browserStorage()?.setItem?.(key, value)
  } catch {
    // Browser storage may be blocked; callers keep their own fallback state.
  }
}

export function removeTextStorage(key: string): void {
  const api = resolveMiniGameStorage() as MiniGameStorageApi | null
  if (api?.removeStorageSync) {
    try {
      api.removeStorageSync(key)
      return
    } catch {
      // Fall through to browser storage.
    }
  }
  try {
    browserStorage()?.removeItem?.(key)
  } catch {
    // Browser storage may be blocked; callers keep their own fallback state.
  }
}

export function confirmAction(message: string): boolean {
  const confirmFn = (globalThis as typeof globalThis & { confirm?: (message: string) => boolean }).confirm
  return typeof confirmFn === 'function' ? confirmFn(message) : true
}
