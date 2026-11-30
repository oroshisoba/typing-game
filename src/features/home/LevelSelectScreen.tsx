import type { LevelId } from '../typing/types'

type LevelSelectScreenProps = {
  onBack: () => void
  onChooseLevel: (levelId: LevelId) => void
}

export function LevelSelectScreen({
  onBack,
  onChooseLevel,
}: LevelSelectScreenProps) {
  return (
    <main className="screen">
      <h1>れべる せんたく</h1>
      <p>れんしゅうを えらんでね</p>
      <div className="actions">
        <button type="button" onClick={() => onChooseLevel('keys')}>
          えいじ
        </button>
        <button type="button" onClick={() => onChooseLevel('vowels')}>
          あいうえお
        </button>
        <button type="button" onClick={() => onChooseLevel('words')}>
          ことば
        </button>
        <button type="button" onClick={() => onChooseLevel('phrases')}>
          ぶんしょう
        </button>
        <button type="button" onClick={onBack}>
          もどる
        </button>
      </div>
    </main>
  )
}
