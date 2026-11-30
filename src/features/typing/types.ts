export type LevelId = 'keys' | 'vowels' | 'words' | 'phrases'
export type PhraseDifficulty = 'short' | 'medium' | 'long'

export type Question = {
  id: string
  levelId: LevelId
  label: string
  accepted: readonly string[]
  difficulty?: PhraseDifficulty
}

export type JudgeResult =
  | { kind: 'reject' }
  | { kind: 'progress'; prefix: string; remaining: readonly string[] }
  | { kind: 'complete'; prefix: string; accepted: string }

export type SessionResult = {
  levelId: LevelId
  sessionId: string
  completedQuestions: number
  totalQuestions: number
  correctKeys: number
  wrongKeys: number
  score: number
  accuracy: number | null
  completedAt: string
}

export type SessionStatus = 'idle' | 'playing' | 'paused' | 'finished'

export type SessionState = {
  sessionId: string
  status: SessionStatus
  levelId: LevelId
  questions: readonly Question[]
  currentQuestionIndex: number
  completedQuestions: number
  prefix: string
  remainingCandidates: readonly string[]
  correctKeys: number
  wrongKeys: number
  finishCount: number
}
