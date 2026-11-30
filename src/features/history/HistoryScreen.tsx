import type { SessionResult } from '../typing/types'

type HistoryScreenProps = {
  results: readonly SessionResult[]
  onBack: () => void
}

export function HistoryScreen({ results, onBack }: HistoryScreenProps) {
  return (
    <main className="screen">
      <h1>きろく</h1>
      {results.length === 0 ? (
        <p>まだ ありません</p>
      ) : (
        <ul>
          {results.map((result) => (
            <li key={result.sessionId}>
              {result.levelId} / {result.score}てん /{' '}
              {result.accuracy === null ? '—' : `${result.accuracy}%`}
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={onBack}>
        ほーむ
      </button>
    </main>
  )
}
