import type { PhraseDifficulty } from '../typing/types'

type PhraseDifficultyScreenProps = {
  onBack: () => void
  onChoose: (difficulty: PhraseDifficulty) => void
}

export function PhraseDifficultyScreen({
  onBack,
  onChoose,
}: PhraseDifficultyScreenProps) {
  return (
    <main className="screen">
      <h1>なんいど せんたく</h1>
      <p>ぶんしょうの ながさを えらんでね</p>
      <div className="actions">
        <button type="button" onClick={() => onChoose('short')}>
          みじかい ぶん
        </button>
        <button type="button" onClick={() => onChoose('medium')}>
          ふつうの ぶん
        </button>
        <button type="button" onClick={() => onChoose('long')}>
          ながい ぶん
        </button>
        <button type="button" onClick={onBack}>
          もどる
        </button>
      </div>
    </main>
  )
}
