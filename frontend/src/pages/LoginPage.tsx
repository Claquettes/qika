import { useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { t } from '../i18n'
import { api } from '../services/api'
import { useAuth } from '../store/auth'

function errorMessage(err: unknown, mode: 'login' | 'register') {
  const status = axios.isAxiosError(err) ? err.response?.status : undefined
  if (status === undefined) return t('Serveur injoignable. Réessaie plus tard.')
  if (status === 429) return t('Trop de tentatives. Réessaie dans quelques minutes.')
  if (mode === 'register') {
    return status === 409 ? t('Cet email est déjà utilisé') : t('Échec de la création du compte')
  }
  return status === 401 || status === 400
    ? t('Identifiants invalides')
    : t('Échec de la connexion. Réessaie plus tard.')
}

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [params] = useSearchParams()
  const [mode, setMode] = useState<'login' | 'register'>(
    params.has('register') ? 'register' : 'login',
  )
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setPending(true)
    try {
      if (mode === 'register') {
        const normalizedEmail = email.trim().toLowerCase()
        await api.post('/auth/register', {
          email: normalizedEmail,
          password,
          firstName: firstName.trim() || undefined,
        })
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

  const isLogin = mode === 'login'

  return (
    <main className="login">
      <h1 className="sr-only">{isLogin ? t('Connexion') : t('Créer un compte')}</h1>
      <Logo height={56} />
      <p className="login-lead">{t('Le chinois, une carte après l’autre.')}</p>
      <form onSubmit={submit}>
        {isLogin ? null : (
          <label className="field">
            <span>{t('Prénom')}</span>
            <input
              autoComplete="given-name"
              placeholder={t('Facultatif')}
              maxLength={40}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>
        )}
        <label className="field">
          <span>{t('Email')}</span>
          <input
            type="email"
            autoComplete="email"
            placeholder={t('nom@exemple.fr')}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="field">
          <span>{t('Mot de passe')}</span>
          <input
            type="password"
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            placeholder={isLogin ? t('Ton mot de passe') : t('8 caractères minimum')}
            required
            minLength={isLogin ? undefined : 8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error ? (
          <p role="alert" className="error">
            {error}
          </p>
        ) : null}
        <button type="submit" className="button primary" disabled={pending}>
          {pending ? t('Un instant…') : isLogin ? t('Se connecter') : t('Créer mon compte')}
        </button>
      </form>
      <button
        type="button"
        className="login-switch"
        onClick={() => {
          setError('')
          setMode(isLogin ? 'register' : 'login')
        }}
      >
        {isLogin ? t('Pas encore de compte ?') : t('Déjà un compte ?')}{' '}
        <u>{isLogin ? t('Créer un compte') : t('Se connecter')}</u>
      </button>
    </main>
  )
}
