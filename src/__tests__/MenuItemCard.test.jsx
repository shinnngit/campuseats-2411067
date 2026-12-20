import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import MenuItemCard from '../components/MenuItemCard.jsx'

// no real Firebase in tests: pretend a student is signed in
vi.mock('../hooks/useAuth.js', () => ({ useAuth: () => ({ user: { uid: 'u1' } }) }))

const item = {
  id: 'x1', name: 'Nasi Mandi Ayam', description: 'Spiced rice',
  price: 11, category: 'Rice', available: true,
}

function renderCard(props) {
  return render(
    <MemoryRouter>
      <MenuItemCard item={item} onAdd={() => {}} {...props} />
    </MemoryRouter>,
  )
}

describe('MenuItemCard', () => {
  it('shows the name and the price with two decimals', () => {
    renderCard()
    expect(screen.getByText('Nasi Mandi Ayam')).toBeInTheDocument()
    expect(screen.getByText('RM 11.00')).toBeInTheDocument()
  })

  it('calls onAdd with the item when Add to cart is clicked', async () => {
    const onAdd = vi.fn() // a fake function that records its calls
    renderCard({ onAdd })
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(onAdd).toHaveBeenCalledWith(item)
  })

  it('disables the button when the item is sold out', () => {
    renderCard({ item: { ...item, available: false } })
    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  })
})