import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../store/auth'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('user@example.com')
  const [password, setPassword] = useState('password123')
  const [error, setError] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch {
      setError('Invalid credentials')
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center">
      <form className="w-96 rounded-xl bg-white p-6 shadow" onSubmit={onSubmit}>
        <h1 className="mb-4 text-xl font-semibold">Login</h1>
        <input className="mb-2 w-full rounded border p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="mb-2 w-full rounded border p-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="mb-2 text-sm text-red-600">{error}</p>}
        <button className="w-full rounded bg-slate-900 py-2 text-white" type="submit">Sign in</button>
      </form>
    </main>
  )
}
