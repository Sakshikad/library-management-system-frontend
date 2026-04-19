import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--color-surface)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, oklch(0.92 0.04 195) 0%, transparent 45%),
            radial-gradient(circle at 80% 0%, oklch(0.94 0.03 85) 0%, transparent 40%),
            radial-gradient(circle at 50% 100%, oklch(0.9 0.02 260) 0%, transparent 50%)`,
        }}
      />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col lg:flex-row">
        <aside className="flex flex-1 flex-col justify-center px-6 py-14 lg:max-w-md lg:px-10 lg:py-20">
          <Link
            to="/login"
            className="font-display text-2xl font-semibold tracking-tight text-stone-900"
          >
            Athenaeum
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-600">
            A quiet catalog for your collection—borrow, return, and curate
            titles with role-aware access for readers and librarians.
          </p>
          <div className="mt-10 hidden h-px w-16 bg-gradient-to-r from-teal-700/60 to-transparent lg:block" />
        </aside>

        <main className="flex flex-1 items-center justify-center px-4 pb-16 pt-4 sm:px-6 lg:px-10 lg:py-20">
          <div className="w-full max-w-md">
            <header className="mb-8">
              <h1 className="font-display text-2xl font-semibold tracking-tight text-stone-900 sm:text-[1.75rem]">
                {title}
              </h1>
              <p className="mt-1.5 text-sm text-stone-600">{subtitle}</p>
            </header>
            <div className="rounded-2xl border border-stone-200/90 bg-[var(--color-panel)] p-8 shadow-[0_1px_0_0_rgba(15,23,42,0.04),0_12px_32px_-8px_rgba(15,23,42,0.12)]">
              {children}
            </div>
            {footer ? (
              <div className="mt-6 text-center text-sm text-stone-600">
                {footer}
              </div>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  )
}
