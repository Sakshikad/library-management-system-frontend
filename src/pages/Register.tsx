import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../components/auth/AuthLayout'
import { RegisterForm } from '../components/auth/RegisterForm'
import { useAuth } from '../context/AuthContext'

export function Register() {
  const { register, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (isAuthenticated) {
    return <Navigate to="/books" replace />
  }

  async function handleRegister(username: string, password: string) {
    await register(username, password)
    navigate('/books', { replace: true })
  }

  return (
    <AuthLayout
      title="Join the library"
      subtitle="Create a member account—no invitation required."
      footer={
        <>
          Already have access?{' '}
          <Link
            to="/login"
            className="font-semibold text-teal-800 underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm onSubmit={handleRegister} />
    </AuthLayout>
  )
}
