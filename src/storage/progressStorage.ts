import type { SessionResult } from '../features/typing/types'

export const STORAGE_KEY = 'typing-adventure.progress.v1'
export const SETTINGS_KEY = 'typing-adventure.settings.v1'

export type StoredProgress = {
  schemaVersion: 1
  results: SessionResult[]
}

export type LoadProgressResult =
  | { ok: true; value: StoredProgress }
  | { ok: false; reason: 'parse_error' | 'schema_mismatch' | 'storage_unavailable' }

export type SaveResultResult =
  | { ok: true; value: StoredProgress }
  | { ok: false; reason: 'quota_exceeded' | 'storage_unavailable' }

export type AppSettings = {
  reducedMotion: boolean
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) {
      return { reducedMotion: false }
    }
    const parsed = JSON.parse(raw) as { reducedMotion?: unknown }
    return { reducedMotion: parsed.reducedMotion === true }
  } catch {
    return { reducedMotion: false }
  }
}

export function saveSettings(settings: AppSettings): boolean {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    return true
  } catch {
    return false
  }
}

function defaultProgress(): StoredProgress {
  return { schemaVersion: 1, results: [] }
}

export function loadProgress(): LoadProgressResult {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { ok: true, value: defaultProgress() }
    }
    let parsed: unknown
    try {
      parsed = JSON.parse(raw)
    } catch {
      return { ok: false, reason: 'parse_error' }
    }
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      !('schemaVersion' in parsed) ||
      (parsed as { schemaVersion?: unknown }).schemaVersion !== 1 ||
      !Array.isArray((parsed as { results?: unknown }).results)
    ) {
      return { ok: false, reason: 'schema_mismatch' }
    }
    return { ok: true, value: parsed as StoredProgress }
  } catch {
    return { ok: false, reason: 'storage_unavailable' }
  }
}

export function saveResult(result: SessionResult): SaveResultResult {
  const loaded = loadProgress()
  const base = loaded.ok ? loaded.value : defaultProgress()
  const deduped = base.results.filter((item) => item.sessionId !== result.sessionId)
  const value: StoredProgress = {
    schemaVersion: 1,
    results: [result, ...deduped].slice(0, 100),
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    return { ok: true, value }
  } catch (error) {
    if (error instanceof Error && error.message.toLowerCase().includes('quota')) {
      return { ok: false, reason: 'quota_exceeded' }
    }
    return { ok: false, reason: 'storage_unavailable' }
  }
}

export function clearHistory():
  | { ok: true }
  | { ok: false; reason: 'storage_unavailable' } {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return { ok: true }
  } catch {
    return { ok: false, reason: 'storage_unavailable' }
  }
}
