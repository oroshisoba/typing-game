import { describe, expect, it, vi } from 'vitest'

import {
  clearHistory,
  loadProgress,
  loadSettings,
  saveResult,
  saveSettings,
  SETTINGS_KEY,
  STORAGE_KEY,
} from './progressStorage'
import type { SessionResult } from '../features/typing/types'

const result: SessionResult = {
  sessionId: 's1',
  levelId: 'words',
  completedQuestions: 5,
  totalQuestions: 5,
  correctKeys: 20,
  wrongKeys: 5,
  score: 50,
  accuracy: 80,
  completedAt: '2026-11-30T00:00:00.000Z',
}

describe('progressStorage', () => {
  it('returns error when JSON is invalid and keeps payload', () => {
    localStorage.setItem(STORAGE_KEY, '{broken')

    const loaded = loadProgress()

    expect(loaded.ok).toBe(false)
    expect(localStorage.getItem(STORAGE_KEY)).toBe('{broken')
  })

  it('saves result and deduplicates by session id', () => {
    saveResult(result)
    saveResult(result)
    const loaded = loadProgress()
    if (!loaded.ok) {
      throw new Error('load should succeed')
    }
    expect(loaded.value.results).toHaveLength(1)
  })

  it('returns recoverable error when setItem throws', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })

    const saved = saveResult(result)

    expect(saved.ok).toBe(false)
    setItem.mockRestore()
  })

  it('clears only this app history key', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ schemaVersion: 1, results: [result] }))
    localStorage.setItem('other-app', 'keep')
    clearHistory()
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
    expect(localStorage.getItem('other-app')).toBe('keep')
  })

  it('loads and saves reduced motion setting', () => {
    expect(loadSettings()).toEqual({ reducedMotion: false })
    saveSettings({ reducedMotion: true })
    expect(localStorage.getItem(SETTINGS_KEY)).toContain('true')
    expect(loadSettings()).toEqual({ reducedMotion: true })
  })
})
