import { describe, expect, it } from 'vitest'

import { getQuestionsByLevel, QUESTIONS } from './questions'

describe('questions data', () => {
  it('has enough words questions for words mode after expansion', () => {
    const words = getQuestionsByLevel('words', 100)
    expect(words.length).toBeGreaterThanOrEqual(100)
  })

  it('supports phrases mode with length difficulties', () => {
    const phrases = getQuestionsByLevel('phrases', 500)
    expect(phrases.length).toBeGreaterThanOrEqual(200)
    expect(QUESTIONS.some((question) => question.levelId === 'phrases')).toBe(true)

    const short = getQuestionsByLevel('phrases', 500, { phraseDifficulty: 'short' })
    const medium = getQuestionsByLevel('phrases', 100, {
      phraseDifficulty: 'medium',
    })
    const long = getQuestionsByLevel('phrases', 500, { phraseDifficulty: 'long' })

    expect(short.length).toBeGreaterThanOrEqual(60)
    expect(medium.length).toBeGreaterThanOrEqual(40)
    expect(long.length).toBeGreaterThanOrEqual(80)
    expect(short.every((question) => question.difficulty === 'short')).toBe(true)
    expect(medium.every((question) => question.difficulty === 'medium')).toBe(true)
    expect(long.every((question) => question.difficulty === 'long')).toBe(true)
  })

  it('accepts both romanization styles for shi/chi/tsu patterns', () => {
    const sushi = QUESTIONS.find((question) => question.label === 'すし')
    const tsukue = QUESTIONS.find((question) => question.label === 'つくえ')
    const hankachi = QUESTIONS.find((question) => question.label === 'ハンカチ')

    expect(sushi?.accepted).toContain('sushi')
    expect(sushi?.accepted).toContain('susi')
    expect(tsukue?.accepted).toContain('tsukue')
    expect(tsukue?.accepted).toContain('tukue')
    expect(hankachi?.accepted).toContain('hankachi')
    expect(hankachi?.accepted).toContain('hankati')
  })
})
