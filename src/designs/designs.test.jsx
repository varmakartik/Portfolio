import { existsSync } from 'node:fs'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import DesignGallery from './DesignGallery'
import { designs } from '../data/designs'

describe('Design gallery', () => {
  it('shows ten designs, each with a working screen and a preview image', () => {
    expect(designs).toHaveLength(10)
    for (const { slug } of designs) expect(existsSync(`public/design/${slug}.jpg`)).toBe(true)
    render(<DesignGallery />)
    expect(screen.getAllByRole('article')).toHaveLength(10)
  })

  it('has interfaces that respond', async () => {
    const user = userEvent.setup()
    render(<DesignGallery />)
    const design = name => within(screen.getByRole('article', { name }))
    await user.click(design('Dabba').getByRole('switch', { name: 'Lunch on Mon' }))
    expect(design('Dabba').getByText('₹360')).toBeInTheDocument()
    await user.click(design('Counter').getByRole('button', { name: 'Take ₹1,797' }))
    expect(design('Counter').getByText('₹1,797 paid')).toBeInTheDocument()
    await user.click(design('Chutti').getByRole('button', { name: /^12 March/ }))
    expect(design('Chutti').getByText(/Nikhil is also away on 12 March/)).toBeInTheDocument()
    await user.click(design('Godown').getByRole('button', { name: 'Low stock' }))
    expect(design('Godown').getAllByRole('row')).toHaveLength(4)
  })
})
