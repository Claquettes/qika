import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { YLBalance, YLButton, YLTopbar, YLChip, YLSeal } from '../components/ui'
import { api } from '../services/api'

type Game = 'ROULETTE' | 'BLACKJACK' | 'PLINKO' | 'SLOTS'

const titles: Record<Game, { title: string; zh: string }> = {
  ROULETTE: { title: 'Roulette', zh: '轮盘' },
  BLACKJACK: { title: 'Blackjack', zh: '廿一点' },
  PLINKO: { title: 'Plinko', zh: '弹珠' },
  SLOTS: { title: 'Machines', zh: '老虎机' },
}

export function CasinoGamePage({ game }: { game: Game }) {
  const queryClient = useQueryClient()
  const [betChips, setBetChips] = useState(10)
  const [selection, setSelection] = useState('')
  const [result, setResult] = useState<{
    dollarsWon: number
    chipsBalance: number
    dollarsBalance: number
  } | null>(null)
  const [error, setError] = useState('')

  const walletQ = useQuery({
    queryKey: ['casino-wallet'],
    queryFn: async () => (await api.get<{ chipsBalance: number; dollarsBalance: number }>('/casino/wallet')).data,
  })

  const playMut = useMutation({
    mutationFn: async () => {
      const { data } = await api.post('/casino/play', { game, betChips, selection })
      return data as {
        dollarsWon: number
        chipsBalance: number
        dollarsBalance: number
      }
    },
    onSuccess: (data) => {
      setResult(data)
      setError('')
      void queryClient.invalidateQueries({ queryKey: ['casino-wallet'] })
      void queryClient.invalidateQueries({ queryKey: ['casino-transactions'] })
    },
    onError: (err: unknown) => {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message
      setError(msg || 'Partie impossible')
      setResult(null)
    },
  })

  const play = (e: FormEvent) => {
    e.preventDefault()
    playMut.mutate()
  }

  const chips = walletQ.data?.chipsBalance ?? 0
  const dollars = walletQ.data?.dollarsBalance ?? 0
  const t = titles[game]

  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <YLTopbar title={t.title} zh={t.zh} right={<YLBalance chips={chips} dollars={dollars} size="sm" />} />

      <div style={{ flex: 1, padding: 24, overflow: 'auto' }}>
        <div
          style={{
            maxWidth: 520,
            margin: '0 auto',
            padding: 24,
            background: 'linear-gradient(180deg, rgba(43,18,20,0.85), rgba(26,10,11,0.95))',
            border: '1px solid rgba(212,162,76,0.25)',
            borderRadius: 2,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
            <YLChip value={5} color="red" size={40} />
            <YLChip value={25} color="gold" size={40} />
            <YLChip value={100} color="jade" size={40} />
          </div>

          <form onSubmit={play} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 6 }}>
                Mise (jetons)
              </div>
              <input
                type="number"
                min={1}
                value={betChips}
                onChange={(e) => setBetChips(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'rgba(11,7,6,0.8)',
                  border: '1px solid rgba(212,162,76,0.3)',
                  color: '#f0c674',
                  fontFamily: 'var(--f-mono)',
                  borderRadius: 2,
                  outline: 'none',
                }}
              />
            </div>
            {game === 'ROULETTE' ? (
              <div>
                <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 6 }}>
                  Sélection (ex. red, black, 17…)
                </div>
                <input
                  value={selection}
                  onChange={(e) => setSelection(e.target.value)}
                  placeholder="red ou black"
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
              </div>
            ) : (
              <div style={{ fontSize: 12, color: '#8a7953' }}>
                Paramètres avancés pour ce jeu : utilise la sélection si l&apos;API en a besoin (sinon laisse vide).
              </div>
            )}
            <YLButton kind="red" size="lg" type="submit" disabled={playMut.isPending} style={{ justifyContent: 'center' }}>
              Jouer · {game}
            </YLButton>
          </form>

          {error ? <p style={{ marginTop: 12, color: '#c8332c', fontSize: 13 }}>{error}</p> : null}
          {result ? (
            <div style={{ marginTop: 18, padding: 14, background: 'rgba(11,7,6,0.5)', borderRadius: 2, fontSize: 13, color: '#bfae84' }}>
              <div>
                Gain dollars : <span className="yl-mono" style={{ color: '#6dbf9a' }}>{result.dollarsWon}</span>
              </div>
              <div>
                Jetons : <span className="yl-mono">{result.chipsBalance}</span> · Dollars :{' '}
                <span className="yl-mono">{Number(result.dollarsBalance).toFixed(2)}</span>
              </div>
            </div>
          ) : null}

          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center' }}>
            <YLSeal text="运" size={36} rotate={-4} />
          </div>
        </div>
      </div>
    </div>
  )
}
