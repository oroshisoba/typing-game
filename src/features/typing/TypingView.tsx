import { TypingFeedbackMotion } from './TypingFeedbackMotion'

type TypingViewProps = {
  label: string
  guide: string
  prefix: string
  nextKey: string | null
  isCompleted: boolean
  wrongKeys: number
  reducedMotion: boolean
}

export function TypingView({
  label,
  guide,
  prefix,
  nextKey,
  isCompleted,
  wrongKeys,
  reducedMotion,
}: TypingViewProps) {
  const feedbackState = isCompleted ? 'completed' : 'correct'
  const typedPart = guide.slice(0, prefix.length)
  const remainingPart = guide.slice(prefix.length)

  return (
    <>
      <h1>れんしゅう</h1>
      <div className="typing-prompt">
        <p className="typing-label">{label}</p>
        <p className="typing-guide">
          <span className="typed-part" data-testid="typed-part">
            {typedPart}
          </span>
          <span className="remaining-part" data-testid="remaining-part">
            {remainingPart}
          </span>
        </p>
      </div>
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
