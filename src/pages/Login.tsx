import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../components/auth/AuthLayout'
import { LoginForm } from '../components/auth/LoginForm'
import { useAuth } from '../context/AuthContext'

export function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (isAuthenticated) {
    return <Navigate to="/books" replace />
  }

  async function handleLogin(username: string, password: string) {
    await login(username, password)
    navigate('/books', { replace: true })
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to manage loans and catalog access."
      footer={
        <>
          New here?{' '}
          <Link
            to="/register"
            className="font-semibold text-teal-800 underline-offset-4 hover:underline"
          >
            Create a member account
          </Link>
        </>
      }
    >
      <LoginForm onSubmit={handleLogin} />
    </AuthLayout>
  )
}
