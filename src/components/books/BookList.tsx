import type { Book } from '../../types'
import { BookCard } from './BookCard'

export type StatusFilter = 'all' | 'available' | 'borrowed'

interface BookListProps {
  books: Book[]
  filter: StatusFilter
  onFilterChange: (f: StatusFilter) => void
  isAdmin: boolean
  busyId: string | null
  onBorrowOrReturn: (book: Book) => void
  onEdit: (book: Book) => void
  onDelete: (book: Book) => void
}

const filters: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'available', label: 'Available' },
  { id: 'borrowed', label: 'On loan' },
]

export function BookList({
  books,
  filter,
  onFilterChange,
  isAdmin,
  busyId,
  onBorrowOrReturn,
  onEdit,
  onDelete,
}: BookListProps) {
  const filtered =
    filter === 'all'
      ? books
      : books.filter((b) => b.status === filter)

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone-500">
          {books.length} title{books.length === 1 ? '' : 's'} in catalog
        </p>
        <div
          className="inline-flex rounded-full border border-stone-200 bg-stone-100/80 p-1"
          role="group"
          aria-label="Filter by status"
        >
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => onFilterChange(id)}
              className={[
                'rounded-full px-4 py-1.5 text-sm font-medium transition',
                filter === id
                  ? 'bg-white text-stone-900 shadow-sm ring-1 ring-stone-200/80'
                  : 'text-stone-600 hover:text-stone-900',
              ].join(' ')}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-200 bg-stone-50/80 px-6 py-16 text-center">
          <p className="font-display text-lg font-medium text-stone-800">
            Nothing here yet
          </p>
          <p className="mt-2 text-sm text-stone-600">
            Try another filter or check back when titles are added.
          </p>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((book) => (
            <li key={book.id}>
              <BookCard
                book={book}
                isAdmin={isAdmin}
                busyId={busyId}
                onBorrowOrReturn={onBorrowOrReturn}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
