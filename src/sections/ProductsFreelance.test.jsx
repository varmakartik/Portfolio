import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Contact from './Contact'
import Freelance from './Freelance'
import Products from './Products'
import { getPortfolioReply } from '../data/portfolioChat'

describe('Products and freelance', () => {
  it('lists each product and opens the chat from KAI', async () => {
    const opened = vi.fn()
    window.addEventListener('open-portfolio-chat', opened)
    render(<Products />)
    for (const name of ['E-Receipt', 'E-Receipt Central', 'KAI']) expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Ask KAI a question' }))
    expect(opened).toHaveBeenCalledTimes(1)
    window.removeEventListener('open-portfolio-chat', opened)
  })

  it('fills in the contact subject without replacing what the visitor typed', async () => {
    const user = userEvent.setup()
    render(<><Freelance /><Contact /></>)
    const start = screen.getByRole('link', { name: 'Start a project' })
    const subject = screen.getByLabelText('What do you have in mind?')
    await user.click(start)
    expect(subject).toHaveValue('Freelance project')
    await user.clear(subject)
    await user.type(subject, 'My own subject')
    await user.click(start)
    expect(subject).toHaveValue('My own subject')
  })

  it('answers product and freelance questions in the local guide', () => {
    expect(getPortfolioReply('Do you do freelance work?').link).toBe('#freelance')
    expect(getPortfolioReply('What is e-receipt central?').text).toMatch(/^E-Receipt Central:/)
    expect(getPortfolioReply('Which products has he developed?').text).toContain('KAI')
  })
})
