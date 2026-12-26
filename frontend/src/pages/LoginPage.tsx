import { useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../store/auth'

type PublicStats = { totalReviews: number; totalUsers: number; totalWords: number }

function errorMessage(err: unknown, mode: 'login' | 'register') {
  const status = axios.isAxiosError(err) ? err.response?.status : undefined
  if (status === undefined) return 'Serveur injoignable. Réessaie plus tard.'
  if (mode === 'register') {
    return status === 409 ? 'Cet email est déjà utilisé' : 'Échec de la création du compte'
  }
  return status === 401 || status === 400
    ? 'Identifiants invalides'
    : 'Échec de la connexion. Réessaie plus tard.'
}

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  const statsQ = useQuery({
    queryKey: ['public-stats'],
    queryFn: async () => (await api.get<PublicStats>('/stats/public')).data,
  })

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setPending(true)
    try {
      if (mode === 'register') {
        const normalizedEmail = email.trim().toLowerCase()
        await api.post('/auth/register', { email: normalizedEmail, password })
        await login(normalizedEmail, password)
      } else {
        await login(email.trim(), password)
      }
      // The cache may still hold the previous user's data.
      queryClient.clear()
      navigate('/welcome')
    } catch (err) {
      setError(errorMessage(err, mode))
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="app-shell">
      <h1>{mode === 'login' ? 'Connexion' : 'Créer un compte'}</h1>
      <form onSubmit={submit}>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Mot de passe (6 caractères minimum)
          <input
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error ? <p role="alert">{error}</p> : null}
        <button type="submit" disabled={pending}>
          {pending ? 'Patiente…' : mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
        </button>
      </form>
      <p>
        <button
          type="button"
          onClick={() => {
            setError('')
            setMode(mode === 'login' ? 'register' : 'login')
          }}
        >
          {mode === 'login' ? 'Pas encore de compte ?' : 'Déjà un compte ?'}
        </button>
      </p>
      {statsQ.data ? (
        <p>
          {statsQ.data.totalReviews} révisions, {statsQ.data.totalWords} mots,{' '}
          {statsQ.data.totalUsers} apprenants
        </p>
      ) : null}
    </main>
  )
}
