import type { Book } from '../../types'

interface BookCardProps {
  book: Book
  isAdmin: boolean
  busyId: string | null
  onBorrowOrReturn: (book: Book) => void
  onEdit: (book: Book) => void
  onDelete: (book: Book) => void
}

export function BookCard({
  book,
  isAdmin,
  busyId,
  onBorrowOrReturn,
  onEdit,
  onDelete,
}: BookCardProps) {
  const busy = busyId === book.id
  const available = book.status === 'available'

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-stone-200/90 bg-[var(--color-panel)] p-5 shadow-sm ring-1 ring-stone-900/[0.04] transition hover:border-stone-300/90 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-lg font-semibold leading-snug text-stone-900">
            {book.title}
          </h2>
          <p className="mt-1 text-sm text-stone-600">{book.author}</p>
        </div>
        <span
          className={
            available
              ? 'shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-200/80'
              : 'shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-950 ring-1 ring-amber-200/80'
          }
        >
          {available ? 'Available' : 'On loan'}
        </span>
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-stone-400">
        First published{' '}
        <span className="text-stone-600">{book.publishedYear}</span>
      </p>
      <div className="mt-6 flex flex-wrap gap-2 border-t border-stone-100 pt-5">
        <button
          type="button"
          disabled={busy}
          onClick={() => onBorrowOrReturn(book)}
          className="inline-flex flex-1 items-center justify-center rounded-full bg-teal-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
        >
          {busy ? '…' : available ? 'Borrow' : 'Return'}
        </button>
        {isAdmin ? (
          <>
            <button
              type="button"
              disabled={busy}
              onClick={() => onEdit(book)}
              className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition hover:border-stone-300 hover:bg-stone-50 disabled:opacity-50"
            >
              Edit
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => onDelete(book)}
              className="rounded-full border border-red-100 bg-red-50/80 px-4 py-2 text-sm font-medium text-red-800 transition hover:bg-red-100 disabled:opacity-50"
            >
              Delete
            </button>
          </>
        ) : null}
      </div>
    </article>
  )
}
