import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { SettingsScreen } from './SettingsScreen'

describe('SettingsScreen', () => {
  it('uses shared action layout and handles button actions', () => {
    const onToggleReducedMotion = vi.fn()
    const onClearHistory = vi.fn()
    const onBack = vi.fn()

    render(
      <SettingsScreen
        reducedMotion={false}
        onToggleReducedMotion={onToggleReducedMotion}
        onClearHistory={onClearHistory}
        onBack={onBack}
      />,
    )

    const actions = screen.getByTestId('settings-actions')
    expect(actions).toHaveClass('actions')

    fireEvent.click(screen.getByRole('button', { name: /うごきを へらす: off/i }))
    fireEvent.click(screen.getByRole('button', { name: /きろくを けす/i }))
    fireEvent.click(screen.getByRole('button', { name: /ほーむ/i }))

    expect(onToggleReducedMotion).toHaveBeenCalledTimes(1)
    expect(onClearHistory).toHaveBeenCalledTimes(1)
    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
