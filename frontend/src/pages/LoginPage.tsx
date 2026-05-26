import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { YLButton, YLDragon, YLFrame, YLSeal } from '../components/ui'
import { api } from '../services/api'
import { useAuth } from '../store/auth'

type PublicStats = {
  totalReviews: number
  totalUsers: number
  totalWords: number
}

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('user@example.com')
  const [password, setPassword] = useState('password123')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  const publicStatsQ = useQuery({
    queryKey: ['public-stats'],
    queryFn: async () => (await api.get<PublicStats>('/stats/public')).data,
    staleTime: 60_000,
  })

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setPending(true)
    try {
      if (mode === 'register') {
        if (password.length < 6) {
          setError('Mot de passe : 6 caractères minimum')
          return
        }
        await api.post('/auth/register', { email, password })
      }
      await login(email, password)
      navigate('/welcome')
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err && 'response' in err
          ? (err as { response?: { status?: number } }).response?.status
          : undefined
      if (mode === 'register' && status === 409) {
        setError('Cet email est déjà utilisé')
      } else if (mode === 'register') {
        setError('Échec de la création du compte')
      } else {
        setError('Identifiants invalides')
      }
    } finally {
      setPending(false)
    }
  }

  const stats = publicStatsQ.data

  return (
    <main className="yl-root yl-bg-lacquer" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.12 }}>
        <YLDragon width={720} opacity={1} />
      </div>
      <YLFrame pad={28} style={{ width: 'min(420px, 92vw)', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <YLSeal text="玉" size={40} rotate={-4} />
          <div>
            <div className="yl-display" style={{ fontSize: 22, color: '#f0c674', fontWeight: 600 }}>
              YùLóng
            </div>
            <div className="yl-caps" style={{ color: '#8a7953', marginTop: 2 }}>
              {mode === 'login' ? 'Connexion' : 'Créer un compte'}
            </div>
          </div>
        </div>

        {stats ? (
          <div
            style={{
              marginBottom: 18,
              padding: '12px 14px',
              border: '1px solid rgba(212,162,76,0.25)',
              background: 'rgba(11,7,6,0.6)',
              borderRadius: 2,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
              textAlign: 'center',
            }}
          >
            {[
              { k: 'Révisions', v: stats.totalReviews },
              { k: 'Apprenants', v: stats.totalUsers },
              { k: 'Mots', v: stats.totalWords },
            ].map((t) => (
              <div key={t.k}>
                <div className="yl-display yl-mono" style={{ fontSize: 18, color: '#f0c674' }}>
                  {t.v.toLocaleString('fr-FR')}
                </div>
                <div className="yl-caps" style={{ color: '#8a7953', fontSize: 9 }}>
                  {t.k}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email"
            style={{
              width: '100%',
              padding: '10px 12px',
              background: 'rgba(11,7,6,0.8)',
              border: '1px solid rgba(212,162,76,0.3)',
              color: '#f4ead3',
              borderRadius: 2,
              outline: 'none',
            }}
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="mot de passe (6+ caractères)"
            style={{
              width: '100%',
              padding: '10px 12px',
              background: 'rgba(11,7,6,0.8)',
              border: '1px solid rgba(212,162,76,0.3)',
              color: '#f4ead3',
              borderRadius: 2,
              outline: 'none',
            }}
          />
          {error ? <p style={{ margin: 0, fontSize: 13, color: '#c8332c' }}>{error}</p> : null}
          <YLButton kind="gold" type="submit" disabled={pending} style={{ width: '100%', justifyContent: 'center' }}>
            {pending ? '…' : mode === 'login' ? 'Entrer' : 'Créer mon compte'}
          </YLButton>
        </form>

        <button
          type="button"
          onClick={() => {
            setError('')
            setMode(mode === 'login' ? 'register' : 'login')
          }}
          style={{
            marginTop: 14,
            width: '100%',
            padding: '8px 0',
            background: 'transparent',
            border: 'none',
            color: '#bfae84',
            cursor: 'pointer',
            fontSize: 12,
            fontFamily: 'inherit',
          }}
        >
          {mode === 'login'
            ? 'Pas encore de compte ? Créer un compte'
            : 'Déjà un compte ? Se connecter'}
        </button>
      </YLFrame>
    </main>
  )
}
