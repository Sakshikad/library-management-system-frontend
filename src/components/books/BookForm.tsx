import { type FormEvent, useState } from 'react'
import type { Book } from '../../types'

const fieldClass =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-stone-900 shadow-sm outline-none transition focus:border-teal-600/40 focus:ring-2 focus:ring-teal-600/15'

interface BookFormProps {
  open: boolean
  mode: 'create' | 'edit'
  initial?: Book | null
  onClose: () => void
  onSubmit: (values: {
    title: string
    author: string
    publishedYear: number
  }) => Promise<void>
}

export function BookForm({
  open,
  mode,
  initial,
  onClose,
  onSubmit,
}: BookFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [author, setAuthor] = useState(initial?.author ?? '')
  const [year, setYear] = useState(
    String(initial?.publishedYear ?? new Date().getFullYear())
  )
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  if (!open) return null

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    const publishedYear = Number.parseInt(year, 10)
    const maxYear = new Date().getFullYear()
    if (!title.trim() || !author.trim()) {
      setError('Title and author are required.')
      return
    }
    if (
      Number.isNaN(publishedYear) ||
      publishedYear < 1000 ||
      publishedYear > maxYear
    ) {
      setError(`Year must be between 1000 and ${maxYear}.`)
      return
    }
    setLoading(true)
    try {
      await onSubmit({
        title: title.trim(),
        author: author.trim(),
        publishedYear,
      })
      onClose()
    } catch {
      setError('Could not save the book. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-form-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-stone-200/90 bg-[var(--color-panel)] p-8 shadow-2xl shadow-stone-900/20">
        <h2
          id="book-form-title"
          className="font-display text-xl font-semibold text-stone-900"
        >
          {mode === 'create' ? 'Add title' : 'Edit title'}
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          {mode === 'create'
            ? 'New entries appear at the top of the catalog.'
            : 'Changes apply immediately for all members.'}
        </p>
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={fieldClass}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Author
            </label>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className={fieldClass}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Published year
            </label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className={fieldClass}
              min={1000}
              max={new Date().getFullYear()}
              required
            />
          </div>
          {error ? (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800 ring-1 ring-red-100">
              {error}
            </p>
          ) : null}
          <div className="mt-2 flex justify-end gap-2 border-t border-stone-100 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-stone-200 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-teal-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-900 disabled:opacity-60"
            >
              {loading ? 'Saving…' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
