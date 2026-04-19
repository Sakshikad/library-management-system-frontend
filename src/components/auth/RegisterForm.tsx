import { type FormEvent, useState } from 'react'
import { authInputClass } from './inputStyles'
import { getApiErrorMessage } from '../../utils/apiError'

interface RegisterFormProps {
  onSubmit: (username: string, password: string) => Promise<void>
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (!/^[a-zA-Z0-9]+$/.test(username) || username.length < 3) {
      setError('Username must be at least 3 alphanumeric characters.')
      return
    }
    setLoading(true)
    try {
      await onSubmit(username, password)
    } catch (err) {
      setError(
        getApiErrorMessage(
          err,
          'Could not create your account. Try a different username.'
        )
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="space-y-1.5">
        <label
          htmlFor="reg-username"
          className="text-xs font-semibold uppercase tracking-wide text-stone-500"
        >
          Username
        </label>
        <input
          id="reg-username"
          name="username"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={authInputClass}
          placeholder="letters and numbers only"
          required
          minLength={3}
          pattern="[a-zA-Z0-9]+"
          title="Alphanumeric only"
        />
      </div>
      <div className="space-y-1.5">
        <label
          htmlFor="reg-password"
          className="text-xs font-semibold uppercase tracking-wide text-stone-500"
        >
          Password
        </label>
        <input
          id="reg-password"
          name="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={authInputClass}
          required
          minLength={6}
        />
      </div>
      <div className="space-y-1.5">
        <label
          htmlFor="reg-confirm"
          className="text-xs font-semibold uppercase tracking-wide text-stone-500"
        >
          Confirm password
        </label>
        <input
          id="reg-confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className={authInputClass}
          required
          minLength={6}
        />
      </div>
      <p className="text-xs leading-relaxed text-stone-500">
        You&apos;ll get a <strong className="text-stone-700">member</strong>{' '}
        account—browse the catalog and borrow or return books. Admin accounts
        are created by your organization, not through this form.
      </p>
      {error ? (
        <p
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800 ring-1 ring-red-100"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={loading}
        className="mt-1 flex h-11 w-full items-center justify-center rounded-lg bg-teal-800 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Creating account…' : 'Create account'}
      </button>
    </form>
  )
}
