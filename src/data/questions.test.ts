import { describe, expect, it } from 'vitest'

import { getQuestionsByLevel, QUESTIONS } from './questions'

describe('questions data', () => {
  it('has enough words questions for words mode after expansion', () => {
    const words = getQuestionsByLevel('words', 100)
    expect(words.length).toBeGreaterThanOrEqual(50)
  })

  it('supports phrases mode with length difficulties', () => {
    const phrases = getQuestionsByLevel('phrases', 100)
    expect(phrases.length).toBeGreaterThanOrEqual(30)
    expect(QUESTIONS.some((question) => question.levelId === 'phrases')).toBe(true)

    const short = getQuestionsByLevel('phrases', 100, { phraseDifficulty: 'short' })
    const medium = getQuestionsByLevel('phrases', 100, {
      phraseDifficulty: 'medium',
    })
    const long = getQuestionsByLevel('phrases', 100, { phraseDifficulty: 'long' })

    expect(short.length).toBeGreaterThanOrEqual(10)
    expect(medium.length).toBeGreaterThanOrEqual(10)
    expect(long.length).toBeGreaterThanOrEqual(10)
    expect(short.every((question) => question.difficulty === 'short')).toBe(true)
    expect(medium.every((question) => question.difficulty === 'medium')).toBe(true)
    expect(long.every((question) => question.difficulty === 'long')).toBe(true)
  })
})
