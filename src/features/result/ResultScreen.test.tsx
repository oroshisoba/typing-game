import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ResultScreen } from './ResultScreen'

describe('ResultScreen', () => {
  it('renders score and accuracy and triggers retry', async () => {
    const onRetry = vi.fn()
    render(
      <ResultScreen
        result={{
          sessionId: 's1',
          levelId: 'words',
          completedQuestions: 5,
          totalQuestions: 5,
          correctKeys: 20,
          wrongKeys: 5,
          score: 50,
          accuracy: 80,
          completedAt: '2026-11-30T00:00:00.000Z',
        }}
        onRetry={onRetry}
        onSelectLevel={vi.fn()}
        onHome={vi.fn()}
      />,
    )

    expect(screen.getByText('50 てん')).toBeInTheDocument()
    expect(screen.getByText('せいかくりつ 80%')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'もういちど' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })
})
