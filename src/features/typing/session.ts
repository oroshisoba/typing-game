import type { JudgeResult, LevelId, Question, SessionResult, SessionState } from './types'

export function createSession(
  levelId: LevelId,
  questions: readonly Question[],
): SessionState {
  const first = questions[0]
  return {
    sessionId: crypto.randomUUID(),
    status: 'playing',
    levelId,
    questions,
    currentQuestionIndex: 0,
    completedQuestions: 0,
    prefix: '',
    remainingCandidates: first?.accepted ?? [],
    correctKeys: 0,
    wrongKeys: 0,
    finishCount: 0,
  }
}

export function computeAccuracy(correct: number, wrong: number): number | null {
  const total = correct + wrong
  if (total === 0) {
    return null
  }
  return Math.round((correct / total) * 100)
}

export function pauseSession(state: SessionState): SessionState {
  if (state.status !== 'playing') {
    return state
  }
  return { ...state, status: 'paused' }
}

export function resumeSession(state: SessionState): SessionState {
  if (state.status !== 'paused') {
    return state
  }
  return { ...state, status: 'playing' }
}

export function applyJudgedKey(
  state: SessionState,
  judged: JudgeResult,
): SessionState {
  if (state.status !== 'playing') {
    return state
  }

  if (judged.kind === 'reject') {
    return { ...state, wrongKeys: state.wrongKeys + 1 }
  }

  const nextCorrect = state.correctKeys + 1
  if (judged.kind === 'progress') {
    return {
      ...state,
      correctKeys: nextCorrect,
      prefix: judged.prefix,
      remainingCandidates: judged.remaining,
    }
  }

  const nextCompleted = state.completedQuestions + 1
  if (nextCompleted >= state.questions.length) {
    return {
      ...state,
      status: 'finished',
      completedQuestions: nextCompleted,
      correctKeys: nextCorrect,
      prefix: judged.prefix,
      remainingCandidates: [judged.accepted],
      finishCount: state.finishCount + 1,
    }
  }

  const nextQuestion = state.questions[nextCompleted]
  return {
    ...state,
    completedQuestions: nextCompleted,
    currentQuestionIndex: nextCompleted,
    correctKeys: nextCorrect,
    prefix: '',
    remainingCandidates: nextQuestion.accepted,
  }
}

export function removeLastAcceptedKey(state: SessionState): SessionState {
  if (state.status !== 'playing' || state.prefix.length === 0) {
    return state
  }

  const nextPrefix = state.prefix.slice(0, -1)
  const currentQuestion = state.questions[state.currentQuestionIndex]
  const remainingCandidates =
    nextPrefix.length === 0
      ? currentQuestion.accepted
      : currentQuestion.accepted.filter((candidate) =>
          candidate.startsWith(nextPrefix),
        )

  return {
    ...state,
    prefix: nextPrefix,
    remainingCandidates,
  }
}

export function finalizeSession(state: SessionState): SessionResult {
  return {
    sessionId: state.sessionId,
    levelId: state.levelId,
    completedQuestions: state.completedQuestions,
    totalQuestions: state.questions.length,
    correctKeys: state.correctKeys,
    wrongKeys: state.wrongKeys,
    score: state.completedQuestions * 10,
    accuracy: computeAccuracy(state.correctKeys, state.wrongKeys),
    completedAt: new Date().toISOString(),
  }
}
