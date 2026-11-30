import { useState } from 'react'

import { HomeScreen } from './features/home/HomeScreen'
import { LevelSelectScreen } from './features/home/LevelSelectScreen'
import { PhraseDifficultyScreen } from './features/home/PhraseDifficultyScreen'
import { HistoryScreen } from './features/history/HistoryScreen'
import { ResultScreen } from './features/result/ResultScreen'
import { SettingsScreen } from './features/settings/SettingsScreen'
import { TypingScreen } from './features/typing/TypingScreen'
import type {
  LevelId,
  PhraseDifficulty,
  SessionResult,
} from './features/typing/types'
import {
  clearHistory,
  loadProgress,
  loadSettings,
  saveResult,
  saveSettings,
} from './storage/progressStorage'

type Screen =
  | 'home'
  | 'level-select'
  | 'phrase-difficulty'
  | 'typing'
  | 'result'
  | 'history'
  | 'settings'

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [selectedLevel, setSelectedLevel] = useState<LevelId | null>(null)
  const [phraseDifficulty, setPhraseDifficulty] = useState<PhraseDifficulty | null>(
    null,
  )
  const [latestResult, setLatestResult] = useState<SessionResult | null>(null)
  const [reducedMotion, setReducedMotion] = useState(
    () => loadSettings().reducedMotion,
  )
  const [saveNotice, setSaveNotice] = useState<string | null>(null)
  const osReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const effectiveReducedMotion = reducedMotion || osReducedMotion

  const loaded = loadProgress()
  const historyResults = loaded.ok ? loaded.value.results : []

  if (screen === 'home') {
    return (
      <HomeScreen
        onStart={() => setScreen('level-select')}
        onOpenHistory={() => setScreen('history')}
        onOpenSettings={() => setScreen('settings')}
      />
    )
  }

  if (screen === 'typing' && selectedLevel) {
    return (
      <TypingScreen
        levelId={selectedLevel}
        reducedMotion={effectiveReducedMotion}
        phraseDifficulty={phraseDifficulty ?? undefined}
        onExit={() => setScreen('level-select')}
        onComplete={(result) => {
          setLatestResult(result)
          const saved = saveResult(result)
          if (!saved.ok) {
            setSaveNotice('ほぞん できませんでした')
          } else {
            setSaveNotice(null)
          }
          setScreen('result')
        }}
      />
    )
  }

  if (screen === 'phrase-difficulty') {
    return (
      <PhraseDifficultyScreen
        onBack={() => setScreen('level-select')}
        onChoose={(difficulty) => {
          setPhraseDifficulty(difficulty)
          setScreen('typing')
        }}
      />
    )
  }

  if (screen === 'result' && latestResult && selectedLevel) {
    return (
      <ResultScreen
        result={latestResult}
        notice={saveNotice}
        onRetry={() => setScreen('typing')}
        onSelectLevel={() => setScreen('level-select')}
        onHome={() => setScreen('home')}
      />
    )
  }

  if (screen === 'history') {
    return <HistoryScreen results={historyResults} onBack={() => setScreen('home')} />
  }

  if (screen === 'settings') {
    return (
      <SettingsScreen
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => {
          setReducedMotion((value) => {
            const next = !value
            if (!saveSettings({ reducedMotion: next })) {
              setSaveNotice('せっていを ほぞん できませんでした')
            } else {
              setSaveNotice(null)
            }
            return next
          })
        }}
        onClearHistory={() => {
          const confirmed = window.confirm('きろくを けしますか？')
          if (!confirmed) {
            return
          }
          const cleared = clearHistory()
          if (!cleared.ok) {
            setSaveNotice('けすことが できませんでした')
            return
          }
        }}
        onBack={() => setScreen('home')}
      />
    )
  }

  return (
    <LevelSelectScreen
      onBack={() => setScreen('home')}
      onChooseLevel={(levelId: LevelId) => {
        setSelectedLevel(levelId)
        if (levelId === 'phrases') {
          setScreen('phrase-difficulty')
          return
        }
        setPhraseDifficulty(null)
        setScreen('typing')
      }}
    />
  )
}

export default App
