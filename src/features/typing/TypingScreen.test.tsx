import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { TypingScreen } from './TypingScreen'
import type { Question } from './types'

const singleQuestion: Question[] = [
  { id: 't1', levelId: 'words', label: 'ねこ', accepted: ['neko'] },
]

describe('TypingScreen', () => {
  it('advances on valid key inputs and shows completion message', () => {
    const onComplete = vi.fn()
    render(
      <TypingScreen
        levelId="words"
        onExit={vi.fn()}
        onComplete={onComplete}
        reducedMotion={true}
        questions={singleQuestion}
      />,
    )

    const stage = screen.getByTestId('typing-stage')
    fireEvent.keyDown(stage, { key: 'n' })
    fireEvent.keyDown(stage, { key: 'e' })
    fireEvent.keyDown(stage, { key: 'k' })
    fireEvent.keyDown(stage, { key: 'o' })

    expect(screen.getAllByText('できた！').length).toBeGreaterThan(0)
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('ignores repeat and composing inputs', () => {
    render(
      <TypingScreen
        levelId="words"
        onExit={vi.fn()}
        onComplete={vi.fn()}
        reducedMotion={true}
        questions={singleQuestion}
      />,
    )

    const stage = screen.getByTestId('typing-stage')

    fireEvent.keyDown(stage, { key: 's', repeat: true })
    fireEvent.keyDown(stage, { key: 'u', isComposing: true })
    fireEvent.keyDown(stage, { key: 's', ctrlKey: true })

    expect(screen.getByText(/つぎは N だよ/)).toBeInTheDocument()
  })

  it('handles backspace by removing one accepted key', () => {
    render(
      <TypingScreen
        levelId="words"
        onExit={vi.fn()}
        onComplete={vi.fn()}
        reducedMotion={true}
        questions={singleQuestion}
      />,
    )

    const stage = screen.getByTestId('typing-stage')
    fireEvent.keyDown(stage, { key: 'n' })
    fireEvent.keyDown(stage, { key: 'e' })
    expect(screen.getByText(/つぎは K だよ/)).toBeInTheDocument()

    fireEvent.keyDown(stage, { key: 'Backspace' })
    expect(screen.getByText(/つぎは E だよ/)).toBeInTheDocument()
    expect(screen.getByText('まちがい 0')).toBeInTheDocument()
  })

  it('shows typed and remaining characters separately', () => {
    render(
      <TypingScreen
        levelId="words"
        onExit={vi.fn()}
        onComplete={vi.fn()}
        reducedMotion={true}
        questions={singleQuestion}
      />,
    )

    const stage = screen.getByTestId('typing-stage')

    fireEvent.keyDown(stage, { key: 'n' })
    fireEvent.keyDown(stage, { key: 'e' })

    expect(screen.getByTestId('typed-part')).toHaveTextContent('ne')
    expect(screen.getByTestId('remaining-part')).toHaveTextContent('ko')
  })
})
