import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { TypingFeedbackMotion } from './TypingFeedbackMotion'

describe('TypingFeedbackMotion', () => {
  it('renders static feedback when reduced motion is enabled', () => {
    render(<TypingFeedbackMotion reducedMotion={true} state="correct" />)
    expect(screen.getByText('いいね！')).toBeInTheDocument()
  })
})
