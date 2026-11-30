import type { JudgeResult, Question } from './types'

export function judgeKey(
  accepted: readonly string[],
  prefix: string,
  key: string,
): JudgeResult {
  const normalized = key.toLowerCase()
  if (!/^[a-z]$/.test(normalized)) {
    return { kind: 'reject' }
  }

  const nextPrefix = `${prefix}${normalized}`
  const remaining = accepted.filter((candidate) =>
    candidate.startsWith(nextPrefix),
  )
  if (remaining.length === 0) {
    return { kind: 'reject' }
  }

  const completed = remaining.find((candidate) => candidate === nextPrefix)
  if (completed) {
    return { kind: 'complete', prefix: nextPrefix, accepted: completed }
  }

  return { kind: 'progress', prefix: nextPrefix, remaining }
}

export function validateQuestionSet(questions: readonly Question[]): void {
  const seenQuestionIds = new Set<string>()

  for (const question of questions) {
    if (seenQuestionIds.has(question.id)) {
      throw new Error(`duplicate question id: ${question.id}`)
    }
    seenQuestionIds.add(question.id)

    if (question.accepted.length === 0) {
      throw new Error(`accepted candidates must not be empty: ${question.id}`)
    }

    const seenCandidates = new Set<string>()
    for (const candidate of question.accepted) {
      if (!/^[a-z]+$/.test(candidate)) {
        throw new Error(`candidate must be lowercase letters: ${question.id}`)
      }
      if (seenCandidates.has(candidate)) {
        throw new Error(`duplicate candidate: ${question.id}`)
      }
      seenCandidates.add(candidate)
    }

    const sorted = [...question.accepted].sort((a, b) => a.length - b.length)
    for (let i = 0; i < sorted.length; i += 1) {
      for (let j = i + 1; j < sorted.length; j += 1) {
        if (sorted[j].startsWith(sorted[i])) {
          throw new Error(`prefix collision: ${question.id}`)
        }
      }
    }
  }
}
