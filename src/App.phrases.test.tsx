import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import App from './App'

describe('phrases difficulty flow', () => {
  it('shows phrase difficulty selection before typing screen', async () => {
    render(<App />)

    await userEvent.click(screen.getByRole('button', { name: 'れんしゅう' }))
    await userEvent.click(screen.getByRole('button', { name: 'ぶんしょう' }))

    expect(screen.getByRole('heading', { name: 'なんいど せんたく' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'みじかい ぶん' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'ふつうの ぶん' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'ながい ぶん' })).toBeInTheDocument()
  })
})
