type HomeScreenProps = {
  onStart: () => void
  onOpenHistory: () => void
  onOpenSettings: () => void
}

export function HomeScreen({
  onStart,
  onOpenHistory,
  onOpenSettings,
}: HomeScreenProps) {
  return (
    <main className="screen">
      <h1>たいぴんぐ ぼうけん</h1>
      <p>れんしゅうを えらんでね</p>
      <div className="actions">
        <button type="button" onClick={onStart}>
          れんしゅう
        </button>
        <button type="button" onClick={onOpenHistory}>
          きろく
        </button>
        <button type="button" onClick={onOpenSettings}>
          せってい
        </button>
      </div>
    </main>
  )
}
