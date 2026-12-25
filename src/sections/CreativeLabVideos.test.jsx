import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import CreativeLab from './CreativeLab'

vi.mock('../data/creativeLab', async importOriginal => ({
  ...await importOriginal(),
  creativeVideos: [{ src: '/ai-lab/film.mp4', poster: '/ai-lab/film.jpg', title: 'Test film', description: 'A short film.', orientation: 'portrait' }],
}))

it('shows published videos in place of the coming-soon message', async () => {
  const user = userEvent.setup()
  render(<CreativeLab standalone />)
  await user.click(screen.getByRole('button', { name: 'Videos' }))
  expect(screen.getByLabelText('Test film').querySelector('source')).toHaveAttribute('src', '/ai-lab/film.mp4')
  expect(screen.getByRole('heading', { name: 'Test film' })).toBeInTheDocument()
  expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument()
})
