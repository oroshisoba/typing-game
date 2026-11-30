import { describe, expect, it } from 'vitest'

import {
  createSession,
  applyJudgedKey,
  computeAccuracy,
  removeLastAcceptedKey,
} from './session'
import type { JudgeResult, Question } from './types'

const questions: Question[] = [
  { id: 'q1', levelId: 'words', label: 'ねこ', accepted: ['neko'] },
  { id: 'q2', levelId: 'words', label: 'いぬ', accepted: ['inu'] },
  { id: 'q3', levelId: 'words', label: 'くま', accepted: ['kuma'] },
  { id: 'q4', levelId: 'words', label: 'すし', accepted: ['sushi', 'susi'] },
  { id: 'q5', levelId: 'words', label: 'りんご', accepted: ['ringo', 'rinngo'] },
]

describe('session transitions', () => {
  it('finishes exactly once after fifth question completion', () => {
    let state = createSession('words', questions)
    const complete: JudgeResult = {
      kind: 'complete',
      prefix: 'done',
      accepted: 'done',
    }

    for (let i = 0; i < 5; i += 1) {
      state = applyJudgedKey(state, complete)
    }

    expect(state.status).toBe('finished')
    expect(state.completedQuestions).toBe(5)
    expect(state.finishCount).toBe(1)
  })

  it('removes one accepted key by backspace without changing counts', () => {
    const state = {
      ...createSession('words', questions),
      currentQuestionIndex: 4,
      prefix: 'rin',
      remainingCandidates: ['ringo', 'rinngo'] as const,
      correctKeys: 3,
      wrongKeys: 2,
    }

    const next = removeLastAcceptedKey(state)

    expect(next.prefix).toBe('ri')
    expect(next.remainingCandidates).toEqual(['ringo', 'rinngo'])
    expect(next.correctKeys).toBe(3)
    expect(next.wrongKeys).toBe(2)
  })

  it('keeps state unchanged when backspace is pressed at empty prefix', () => {
    const state = createSession('words', questions)

    const next = removeLastAcceptedKey(state)

    expect(next).toBe(state)
  })
})

describe('computeAccuracy', () => {
  it('returns null when denominator is zero', () => {
    expect(computeAccuracy(0, 0)).toBeNull()
  })

  it('rounds percentage to nearest integer', () => {
    expect(computeAccuracy(20, 5)).toBe(80)
  })
})
