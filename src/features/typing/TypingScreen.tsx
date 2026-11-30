import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'

import { getQuestionsByLevel } from '../../data/questions'
import { judgeKey } from './engine'
import {
  finalizeSession,
  pauseSession,
  resumeSession,
  createSession,
  applyJudgedKey,
  removeLastAcceptedKey,
} from './session'
import { TypingView } from './TypingView'
import type {
  LevelId,
  PhraseDifficulty,
  Question,
  SessionResult,
  SessionState,
} from './types'

type TypingScreenProps = {
  levelId: LevelId
  onExit: () => void
  onComplete: (result: SessionResult) => void
  reducedMotion: boolean
  phraseDifficulty?: PhraseDifficulty
  questions?: readonly Question[]
}

function shouldHandleKey(event: KeyboardEvent<HTMLElement>): boolean {
  if (event.nativeEvent.isComposing || event.repeat) {
    return false
  }
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return false
  }
  return /^[a-zA-Z]$/.test(event.key)
}

export function TypingScreen({
  levelId,
  onExit,
  onComplete,
  reducedMotion,
  phraseDifficulty,
  questions,
}: TypingScreenProps) {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const completedRef = useRef(false)
  const levelQuestions = useMemo(
    () =>
      questions ??
      getQuestionsByLevel(levelId, 5, {
        phraseDifficulty,
      }),
    [levelId, phraseDifficulty, questions],
  )
  const [session, setSession] = useState<SessionState>(() =>
    createSession(levelId, levelQuestions),
  )

  useEffect(() => {
    stageRef.current?.focus()
  }, [])

  useEffect(() => {
    if (session.status !== 'finished' || completedRef.current) {
      return
    }
    completedRef.current = true
    onComplete(finalizeSession(session))
  }, [onComplete, session])

  const currentQuestion = session.questions[session.currentQuestionIndex] ?? null
  if (!currentQuestion) {
    return (
      <main className="screen">
        <p>もんだいが ありません</p>
        <button type="button" onClick={onExit}>
          もどる
        </button>
      </main>
    )
  }

  const guideCandidate =
    session.remainingCandidates[0] ?? currentQuestion.accepted[0]
  const nextKey =
    session.status === 'finished' ? null : guideCandidate[session.prefix.length]

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      setSession((prev) =>
        prev.status === 'paused' ? resumeSession(prev) : pauseSession(prev),
      )
      return
    }
    if (event.key === 'Backspace') {
      event.preventDefault()
      setSession((prev) => removeLastAcceptedKey(prev))
      return
    }
    if (session.status !== 'playing' || !shouldHandleKey(event)) {
      return
    }
    const judged = judgeKey(session.remainingCandidates, session.prefix, event.key)
    setSession((prev) => applyJudgedKey(prev, judged))
  }

  return (
    <main
      className="screen"
      tabIndex={0}
      data-testid="typing-stage"
      ref={stageRef}
      onKeyDown={onKeyDown}
    >
      <p>
        {session.currentQuestionIndex + 1} / {session.questions.length}
      </p>
      <TypingView
        label={currentQuestion.label}
        guide={guideCandidate}
        prefix={session.prefix}
        nextKey={nextKey ?? null}
        isCompleted={session.status === 'finished'}
        wrongKeys={session.wrongKeys}
        reducedMotion={reducedMotion}
      />
      {session.status === 'paused' ? <p>いったん やすみ</p> : null}
      <div className="actions">
        <button
          type="button"
          onClick={() =>
            setSession((prev) =>
              prev.status === 'paused' ? resumeSession(prev) : pauseSession(prev),
            )
          }
        >
          {session.status === 'paused' ? 'つづける' : 'やすむ'}
        </button>
        <button type="button" onClick={onExit}>
          もどる
        </button>
      </div>
    </main>
  )
}
