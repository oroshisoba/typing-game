import { TypingFeedbackMotion } from './TypingFeedbackMotion'

type TypingViewProps = {
  label: string
  guide: string
  nextKey: string | null
  isCompleted: boolean
  wrongKeys: number
  reducedMotion: boolean
}

export function TypingView({
  label,
  guide,
  nextKey,
  isCompleted,
  wrongKeys,
  reducedMotion,
}: TypingViewProps) {
  const feedbackState = isCompleted ? 'completed' : 'correct'

  return (
    <>
      <h1>れんしゅう</h1>
      <p>{label}</p>
      <p>{guide}</p>
      {isCompleted ? (
        <p>できた！</p>
      ) : (
        <p aria-live="polite">つぎは {nextKey?.toUpperCase()} だよ</p>
      )}
      <TypingFeedbackMotion reducedMotion={reducedMotion} state={feedbackState} />
      <p>まちがい {wrongKeys}</p>
    </>
  )
}
