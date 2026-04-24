import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { YLButton, YLDragon, YLFrame, YLSeal } from '../components/ui'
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
      navigate('/welcome')
    } catch {
      setError('Identifiants invalides')
    }
  }

  return (
    <main className="yl-root yl-bg-lacquer" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.12 }}>
        <YLDragon width={720} opacity={1} />
      </div>
      <YLFrame pad={28} style={{ width: 'min(400px, 92vw)', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <YLSeal text="玉" size={40} rotate={-4} />
          <div>
            <div className="yl-display" style={{ fontSize: 22, color: '#f0c674', fontWeight: 600 }}>
              YùLóng
            </div>
            <div className="yl-caps" style={{ color: '#8a7953', marginTop: 2 }}>
              Connexion
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
          <YLButton kind="gold" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
            Entrer
          </YLButton>
        </form>
      </YLFrame>
    </main>
  )
}
