import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { Book } from '../../types'
import { BookList } from './BookList'

const sample: Book[] = [
  {
    id: 'a',
    title: 'Alpha',
    author: 'A',
    status: 'available',
    publishedYear: 2020,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'b',
    title: 'Beta',
    author: 'B',
    status: 'borrowed',
    publishedYear: 2021,
    createdAt: '',
    updatedAt: '',
  },
]

describe('BookList', () => {
  it('renders book titles', () => {
    render(
      <BookList
        books={sample}
        filter="all"
        onFilterChange={vi.fn()}
        isAdmin={false}
        busyId={null}
        onBorrowOrReturn={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.getByText('Alpha')).toBeInTheDocument()
    expect(screen.getByText('Beta')).toBeInTheDocument()
  })

  it('shows admin actions only for admin', () => {
    const { rerender } = render(
      <BookList
        books={sample}
        filter="all"
        onFilterChange={vi.fn()}
        isAdmin={false}
        busyId={null}
        onBorrowOrReturn={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.queryByRole('button', { name: /edit/i })).not.toBeInTheDocument()

    rerender(
      <BookList
        books={sample}
        filter="all"
        onFilterChange={vi.fn()}
        isAdmin
        busyId={null}
        onBorrowOrReturn={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    const cards = screen.getAllByRole('article')
    expect(
      within(cards[0]!).getByRole('button', { name: /edit/i })
    ).toBeInTheDocument()
  })

  it('filters by status', async () => {
    const user = userEvent.setup()
    const onFilterChange = vi.fn()

    render(
      <BookList
        books={sample}
        filter="all"
        onFilterChange={onFilterChange}
        isAdmin={false}
        busyId={null}
        onBorrowOrReturn={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    await user.click(screen.getByRole('button', { name: /^on loan$/i }))

    expect(onFilterChange).toHaveBeenCalledWith('borrowed')
  })
})
