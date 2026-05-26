import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import {
  YLButton,
  YLDragon,
  YLFrame,
  YLJade,
  YLCoin,
  YLSeal,
  YLTopbar,
  YlIcons,
} from '../components/ui'
import { api } from '../services/api'

type Wallet = {
  chipsBalance: number
  dollarsBalance: number
}

type Tx = {
  id: string
  type: string
  game: string | null
  chipsAmount: number
  dollarsAmount: number
  createdAt: string
}

const games = [
  { n: 'Roulette', zh: '轮盘', ch: '轮', desc: 'Rouge ou noir · numéros', min: 10, col: '#c8332c', path: '/casino/roulette' },
  { n: 'Blackjack', zh: '廿一点', ch: '廿', desc: 'Bat le croupier à 21', min: 25, col: '#4a9d7c', path: '/casino/blackjack' },
  { n: 'Plinko', zh: '弹珠', ch: '珠', desc: 'Laisse tomber', min: 5, col: '#4a8db8', path: '/casino/plinko' },
  { n: 'Machines', zh: '老虎机', ch: '机', desc: 'Slots', min: 1, col: '#d4a24c', path: '/casino/slots' },
]

export function CasinoHubPage() {
  const walletQ = useQuery({
    queryKey: ['casino-wallet'],
    queryFn: async () => (await api.get<Wallet>('/casino/wallet')).data,
  })

  const txQ = useQuery({
    queryKey: ['casino-transactions'],
    queryFn: async () => (await api.get<Tx[]>('/casino/transactions')).data,
  })

  const chips = walletQ.data?.chipsBalance ?? 0
  const dollars = walletQ.data?.dollarsBalance ?? 0
  const txs = txQ.data ?? []

  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', minHeight: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 60, right: -40, pointerEvents: 'none' }}>
        <YLDragon width={400} opacity={0.06} />
      </div>
      <YLTopbar
        title="Casino Impérial"
        zh="御赌场"
        subtitle="Portefeuille · jetons & dollars"
        right={
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/review" style={{ textDecoration: 'none' }}>
              <YLButton kind="ghost" size="sm">
                Gagner des jetons
              </YLButton>
            </Link>
          </div>
        }
      />

      <div
        style={{
          padding: 'clamp(12px, 4vw, 28px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          flex: 1,
          overflow: 'auto',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <YLFrame
          pad={22}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
            gap: 24,
          }}
        >
          <div>
            <div className="yl-caps" style={{ color: '#8a7953' }}>
              Jetons
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
              <YLCoin size={52} character="财" />
              <div className="yl-display yl-mono" style={{ fontSize: 42, color: '#f0c674', lineHeight: 1, fontWeight: 500 }}>
                {chips.toLocaleString()}
              </div>
            </div>
          </div>
          <div style={{ borderLeft: '1px solid rgba(212,162,76,0.2)', paddingLeft: 24 }}>
            <div className="yl-caps" style={{ color: '#8a7953' }}>
              Dollars
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
              <YLJade size={52} />
              <div className="yl-display yl-mono" style={{ fontSize: 42, color: '#6dbf9a', lineHeight: 1, fontWeight: 500 }}>
                ${Number(dollars).toFixed(2)}
              </div>
            </div>
          </div>
        </YLFrame>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
            <div>
              <div className="yl-caps" style={{ color: '#8a7953' }}>
                Choisis ton jeu
              </div>
              <h3 className="yl-display" style={{ fontSize: 22, color: '#f4ead3', margin: '4px 0 0', fontWeight: 500 }}>
                Table des jeux <span className="yl-zh" style={{ fontSize: 15, color: '#8a7953', marginLeft: 8 }}>游戏厅</span>
              </h3>
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 140px), 1fr))',
              gap: 14,
            }}
          >
            {games.map((g) => (
              <Link key={g.path} to={g.path} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div
                  style={{
                    padding: 18,
                    height: 200,
                    background: 'linear-gradient(180deg, rgba(43,18,20,0.8), rgba(26,10,11,0.95))',
                    border: '1px solid rgba(212,162,76,0.25)',
                    borderRadius: 2,
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                >
                  <div className="yl-zh" style={{ position: 'absolute', top: 16, right: 16, fontSize: 80, color: `${g.col}22`, lineHeight: 1 }}>
                    {g.ch}
                  </div>
                  <div style={{ position: 'absolute', top: 12, left: 12 }}>
                    <YLSeal text={g.ch} size={30} rotate={-6} />
                  </div>
                  <div style={{ position: 'absolute', bottom: 18, left: 18, right: 18 }}>
                    <div className="yl-zh" style={{ color: '#8a7953', fontSize: 11 }}>
                      {g.zh}
                    </div>
                    <h4 className="yl-display" style={{ fontSize: 24, color: '#f0c674', margin: '2px 0 6px', fontWeight: 500 }}>
                      {g.n}
                    </h4>
                    <div style={{ color: '#bfae84', fontSize: 11 }}>{g.desc}</div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 12,
                        paddingTop: 10,
                        borderTop: '1px solid rgba(212,162,76,0.15)',
                      }}
                    >
                      <div className="yl-caps" style={{ color: '#8a7953' }}>
                        Min · <span className="yl-mono" style={{ color: '#f0c674' }}>{g.min} jetons</span>
                      </div>
                      <YlIcons.Arrow s={12} style={{ color: '#d4a24c' }} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div
          style={{
            padding: 20,
            background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))',
            border: '1px solid rgba(212,162,76,0.18)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
            <h3 className="yl-display" style={{ fontSize: 18, color: '#f4ead3', margin: 0, fontWeight: 500 }}>
              Activité récente <span className="yl-zh" style={{ color: '#8a7953', fontSize: 13, marginLeft: 6 }}>记录</span>
            </h3>
          </div>
          {txs.slice(0, 12).map((tx, i) => {
            const chip = tx.chipsAmount !== 0
            const win = chip ? tx.chipsAmount > 0 : tx.dollarsAmount > 0
            const val = chip ? tx.chipsAmount : tx.dollarsAmount
            return (
              <div
                key={tx.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '32px 1fr auto',
                  gap: 14,
                  padding: '12px 0',
                  borderBottom: i < Math.min(11, txs.length - 1) ? '1px solid rgba(212,162,76,0.08)' : 'none',
                  alignItems: 'center',
                }}
              >
                {chip ? <YLCoin size={24} character="财" /> : <YLJade size={24} />}
                <div>
                  <div style={{ color: '#f4ead3', fontSize: 13 }}>
                    {tx.type} {tx.game ? <span className="yl-zh" style={{ color: '#8a7953', fontSize: 11, marginLeft: 6 }}>{tx.game}</span> : null}
                  </div>
                  <div style={{ color: '#8a7953', fontSize: 11 }}>{new Date(tx.createdAt).toLocaleString('fr-FR')}</div>
                </div>
                <div className="yl-mono" style={{ color: win ? '#6dbf9a' : '#c8332c', fontSize: 14, fontWeight: 600 }}>
                  {val > 0 ? '+' : ''}
                  {chip ? val : `${val.toFixed(2)} $`}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
