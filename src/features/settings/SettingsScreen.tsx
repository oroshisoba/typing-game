type SettingsScreenProps = {
  reducedMotion: boolean
  onToggleReducedMotion: () => void
  onClearHistory: () => void
  onBack: () => void
}

export function SettingsScreen({
  reducedMotion,
  onToggleReducedMotion,
  onClearHistory,
  onBack,
}: SettingsScreenProps) {
  return (
    <main className="screen">
      <h1>せってい</h1>
      <p>つかいやすく かえられるよ</p>
      <div className="actions" data-testid="settings-actions">
        <button type="button" onClick={onToggleReducedMotion}>
          うごきを へらす: {reducedMotion ? 'ON' : 'OFF'}
        </button>
        <button type="button" onClick={onClearHistory}>
          きろくを けす
        </button>
        <button type="button" onClick={onBack}>
          ほーむ
        </button>
      </div>
    </main>
  )
}
