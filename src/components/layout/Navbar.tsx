import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const navLink =
  'rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-150'

export function Navbar() {
  const { user, logout, isAdmin } = useAuth()

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[color-mix(in_oklab,var(--color-panel)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <NavLink
          to="/books"
          className="font-display text-lg font-semibold tracking-tight text-stone-900"
        >
          Athenaeum
        </NavLink>
        <nav className="flex flex-1 items-center justify-center gap-1 sm:justify-start sm:pl-6">
          <NavLink
            to="/books"
            className={({ isActive }) =>
              [
                navLink,
                isActive
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900',
              ].join(' ')
            }
          >
            Catalog
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              [
                navLink,
                isActive
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900',
              ].join(' ')
            }
          >
            Overview
          </NavLink>
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-stone-900">{user?.username}</p>
            <p className="text-xs text-stone-500">
              {isAdmin ? 'Librarian' : 'Member'}
            </p>
          </div>
          <span
            className={
              isAdmin
                ? 'rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-950 ring-1 ring-amber-200/80 sm:hidden'
                : 'rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-200/80 sm:hidden'
            }
          >
            {isAdmin ? 'Admin' : 'Member'}
          </span>
          <button
            type="button"
            onClick={logout}
            className="rounded-full border border-stone-200 bg-white px-3.5 py-2 text-sm font-medium text-stone-800 shadow-sm transition hover:border-stone-300 hover:bg-stone-50"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  )
}
