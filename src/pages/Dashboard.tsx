import { Layout } from '../components/layout/Layout'
import { useAuth } from '../context/AuthContext'

export function Dashboard() {
  const { user, isAdmin } = useAuth()

  return (
    <Layout>
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-stone-900">
          Overview
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Signed in as <strong className="text-stone-800">{user?.username}</strong>
          {isAdmin ? (
            <span className="text-stone-600"> — librarian access</span>
          ) : (
            <span className="text-stone-600"> — member access</span>
          )}
          .
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-stone-200/90 bg-[var(--color-panel)] p-6 shadow-sm ring-1 ring-stone-900/[0.04]">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Catalog
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Open <strong className="text-stone-800">Catalog</strong> to browse
              books, filter by availability, and borrow or return titles.
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200/90 bg-[var(--color-panel)] p-6 shadow-sm ring-1 ring-stone-900/[0.04]">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              Your role
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {isAdmin ? (
                <>
                  As a <strong className="text-stone-800">librarian</strong>,
                  you can add, edit, and remove catalog entries.
                </>
              ) : (
                <>
                  As a <strong className="text-stone-800">member</strong>, you
                  can browse and update loan status only.
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
