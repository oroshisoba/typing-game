import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import App from '../../App'

describe('App home flow', () => {
  it('shows three level choices after clicking れんしゅう', async () => {
    render(<App />)

    await userEvent.click(screen.getByRole('button', { name: 'れんしゅう' }))

    expect(screen.getByRole('button', { name: 'えいじ' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'あいうえお' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'ことば' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'ぶんしょう' })).toBeInTheDocument()
  })
})
