import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Features } from './features'

// Mock framer-motion to avoid hook issues in test environment
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, whileInView, initial, transition, whileHover, ...props }: any) => <div {...props}>{children}</div>,
    h2: ({ children, whileInView, initial, transition, ...props }: any) => <h2 {...props}>{children}</h2>,
    p: ({ children, whileInView, initial, transition, ...props }: any) => <p {...props}>{children}</p>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

describe('Features Component', () => {
  it('renders features section heading', () => {
    render(<Features />)
    expect(screen.getByText(/功能/i)).toBeDefined()
  })
})
