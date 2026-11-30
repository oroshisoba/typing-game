import { describe, expect, it } from 'vitest'

import { judgeKey, validateQuestionSet } from './engine'
import type { Question } from './types'

describe('judgeKey', () => {
  it('accepts alternate path for すし as susi', () => {
    let prefix = ''

    for (const key of ['s', 'u', 's', 'i']) {
      const result = judgeKey(['sushi', 'susi'], prefix, key)
      if (result.kind === 'reject') {
        throw new Error('unexpected reject')
      }
      prefix = result.prefix
    }

    expect(prefix).toBe('susi')
  })

  it('rejects invalid key without changing prefix', () => {
    const result = judgeKey(['neko'], 'n', 'x')

    expect(result).toEqual({ kind: 'reject' })
  })

  it('accepts uppercase letter keys', () => {
    const result = judgeKey(['neko'], '', 'N')

    expect(result.kind).toBe('progress')
    if (result.kind !== 'progress') {
      return
    }
    expect(result.prefix).toBe('n')
    expect(result.remaining).toEqual(['neko'])
  })

  it('completes ringo candidate', () => {
    let prefix = ''
    let completed = false

    for (const key of ['r', 'i', 'n', 'g', 'o']) {
      const result = judgeKey(['ringo', 'rinngo'], prefix, key)
      if (result.kind === 'reject') {
        throw new Error('unexpected reject')
      }
      prefix = result.prefix
      completed = result.kind === 'complete'
    }

    expect(completed).toBe(true)
    expect(prefix).toBe('ringo')
  })
})

describe('validateQuestionSet', () => {
  it('throws when accepted candidate has prefix collision', () => {
    const questions: Question[] = [
      { id: 'q1', levelId: 'words', label: 'test', accepted: ['abc', 'ab'] },
    ]

    expect(() => validateQuestionSet(questions)).toThrowError(
      /prefix collision/i,
    )
  })
})
