import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Pricing } from './pricing'

// Mock the Switch component to avoid Radix UI/React 19 compatibility issues in test environment
vi.mock('./ui/switch', () => ({
  Switch: () => <div role="switch">MockSwitch</div>
}))

describe('Pricing Component', () => {
  it('renders pricing tiers correctly', () => {
    render(<Pricing />)
    
    expect(screen.getByText('Free')).toBeDefined()
    expect(screen.getByText('Pro')).toBeDefined()
    expect(screen.getByText('Enterprise')).toBeDefined()
  })

  it('renders billing toggle', () => {
    render(<Pricing />)
    
    expect(screen.getByText(/Monthly/i)).toBeDefined()
    expect(screen.getByText(/Yearly/i)).toBeDefined()
    expect(screen.getByRole('switch')).toBeDefined()
  })
})
