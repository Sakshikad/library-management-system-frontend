import { useCallback, useEffect, useState } from 'react'
import { BookForm } from '../components/books/BookForm'
import {
  BookList,
  type StatusFilter,
} from '../components/books/BookList'
import { Layout } from '../components/layout/Layout'
import { useAuth } from '../context/AuthContext'
import * as bookService from '../services/bookService'
import type { Book } from '../types'

export function Books() {
  const { isAdmin } = useAuth()
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create')
  const [editing, setEditing] = useState<Book | null>(null)

  const showToast = useCallback((message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(null), 4000)
  }, [])

  useEffect(() => {
    let cancelled = false
    bookService
      .fetchBooks()
      .then((data) => {
        if (!cancelled) {
          setBooks(data)
          setLoadError(null)
        }
      })
      .catch(() => {
        if (!cancelled) setLoadError('Could not load books. Please try again.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function handleBorrowOrReturn(book: Book) {
    const next: 'available' | 'borrowed' =
      book.status === 'available' ? 'borrowed' : 'available'
    setBusyId(book.id)
    try {
      const updated = await bookService.patchBookStatus(book.id, next)
      setBooks((prev) => prev.map((b) => (b.id === updated.id ? updated : b)))
      showToast(
        next === 'borrowed'
          ? `Borrowed “${updated.title}”.`
          : `Returned “${updated.title}”.`
      )
    } catch {
      showToast('Could not update status.')
    } finally {
      setBusyId(null)
    }
  }

  function openCreate() {
    setFormMode('create')
    setEditing(null)
    setFormOpen(true)
  }

  function openEdit(book: Book) {
    setFormMode('edit')
    setEditing(book)
    setFormOpen(true)
  }

  async function handleFormSubmit(values: {
    title: string
    author: string
    publishedYear: number
  }) {
    if (formMode === 'create') {
      const created = await bookService.createBook(values)
      setBooks((prev) => [created, ...prev])
      showToast(`Added “${created.title}”.`)
    } else if (editing) {
      const updated = await bookService.updateBook(editing.id, values)
      setBooks((prev) => prev.map((b) => (b.id === updated.id ? updated : b)))
      showToast(`Updated “${updated.title}”.`)
    }
  }

  async function handleDelete(book: Book) {
    if (!window.confirm(`Delete “${book.title}”?`)) return
    setBusyId(book.id)
    try {
      await bookService.deleteBook(book.id)
      setBooks((prev) => prev.filter((b) => b.id !== book.id))
      showToast(`Deleted “${book.title}”.`)
    } catch {
      showToast('Could not delete the book.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <Layout>
      {toast ? (
        <div
          className="fixed bottom-6 left-1/2 z-[60] max-w-md -translate-x-1/2 rounded-full border border-stone-200/90 bg-stone-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-stone-900/20"
          role="status"
        >
          {toast}
        </div>
      ) : null}

      <div className="space-y-8">
        <div className="flex flex-col gap-6 border-b border-stone-200/80 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Catalog
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600">
              Browse titles, filter by availability, and borrow or return as a
              member. Librarians can add and maintain records.
            </p>
          </div>
          {isAdmin ? (
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-teal-800 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-900"
            >
              Add title
            </button>
          ) : null}
        </div>

        {loadError ? (
          <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-800">
            {loadError}
          </p>
        ) : null}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-48 animate-pulse rounded-2xl bg-stone-200/70"
              />
            ))}
          </div>
        ) : (
          <BookList
            books={books}
            filter={filter}
            onFilterChange={setFilter}
            isAdmin={isAdmin}
            busyId={busyId}
            onBorrowOrReturn={handleBorrowOrReturn}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        )}
      </div>

      <BookForm
        key={
          formOpen ? `${formMode}-${editing?.id ?? 'new'}` : 'book-form-closed'
        }
        open={formOpen}
        mode={formMode}
        initial={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </Layout>
  )
}
