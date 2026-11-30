import type { SessionResult } from '../typing/types'

type ResultScreenProps = {
  result: SessionResult
  notice?: string | null
  onRetry: () => void
  onSelectLevel: () => void
  onHome: () => void
}

export function ResultScreen({
  result,
  notice,
  onRetry,
  onSelectLevel,
  onHome,
}: ResultScreenProps) {
  return (
    <main className="screen">
      {notice ? <p>{notice}</p> : null}
      <h1>けっか</h1>
      <p>
        {result.completedQuestions} / {result.totalQuestions} もん
      </p>
      <p>{result.score} てん</p>
      <p>
        せいかくりつ{' '}
        {result.accuracy === null ? '—' : `${result.accuracy.toString()}%`}
      </p>
      <div className="actions">
        <button type="button" onClick={onRetry}>
          もういちど
        </button>
        <button type="button" onClick={onSelectLevel}>
          れべる せんたく
        </button>
        <button type="button" onClick={onHome}>
          ほーむ
        </button>
      </div>
    </main>
  )
}
