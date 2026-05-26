import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import {
  YLBalance,
  YLButton,
  YLDragon,
  YLLantern,
  YLProgress,
  YLSeal,
  YlIcons,
} from '../components/ui'
import { useAuth } from '../store/auth'
import { api } from '../services/api'

type Dashboard = {
  wordsDueToday: number
  currentStreak: number
  totalPoints: number
}

type Overview = {
  chipsNet: number
}

type PublicStats = {
  totalReviews: number
  totalUsers: number
  totalWords: number
}

export function WelcomePage() {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const deleteAccount = async () => {
    if (
      !window.confirm(
        'Supprimer définitivement ton compte ? Toutes tes révisions et ton dictionnaire seront effacés.',
      )
    ) {
      return
    }
    try {
      await api.delete('/users/me')
      logout()
      navigate('/login', { replace: true })
    } catch {
      window.alert('Échec de la suppression. Réessaie plus tard.')
    }
  }

  const publicStatsQ = useQuery({
    queryKey: ['public-stats'],
    queryFn: async () => (await api.get<PublicStats>('/stats/public')).data,
    staleTime: 60_000,
  })

  const dashboardQ = useQuery({
    queryKey: ['stats-dashboard'],
    queryFn: async () => (await api.get<Dashboard>('/stats/dashboard')).data,
  })

  const walletQ = useQuery({
    queryKey: ['casino-wallet'],
    queryFn: async () => (await api.get<{ chipsBalance: number; dollarsBalance: number }>('/casino/wallet')).data,
  })

  const overviewQ = useQuery({
    queryKey: ['stats-overview'],
    queryFn: async () => (await api.get<Overview>('/stats/overview')).data,
  })

  const d = dashboardQ.data
  const chips = walletQ.data?.chipsBalance ?? 0
  const dollars = walletQ.data?.dollarsBalance ?? 0
  const chipsNet = overviewQ.data?.chipsNet ?? 0
  const xp = d?.totalPoints ?? 0
  const level = Math.max(1, Math.floor(xp / 200) + 1)
  const xpInLevel = xp % 200
  const xpProgress = xpInLevel / 200

  return (
    <div
      className="yl-root yl-bg-lacquer"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: '8%', left: '-5%', pointerEvents: 'none' }}>
        <YLDragon width={520} opacity={0.07} />
      </div>
      <div style={{ position: 'absolute', bottom: '6%', right: '-4%', pointerEvents: 'none', transform: 'scaleX(-1)' }}>
        <YLDragon width={420} opacity={0.06} />
      </div>
      <div style={{ position: 'absolute', top: 30, left: 80, pointerEvents: 'none' }}>
        <YLLantern size={44} label="福" />
      </div>
      <div style={{ position: 'absolute', top: 60, right: 90, pointerEvents: 'none' }}>
        <YLLantern size={38} label="运" />
      </div>

      <div style={{ padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <YLSeal text="玉" size={36} rotate={-4} />
          <div>
            <div className="yl-display" style={{ color: '#f0c674', fontSize: 22, lineHeight: 1, fontWeight: 600 }}>
              YùLóng
            </div>
            <div className="yl-caps" style={{ color: '#8a7953', fontSize: 9, marginTop: 2 }}>
              玉龙 · Révise & Parie
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <YLBalance chips={chips} dollars={dollars} />
          <button
            type="button"
            className="yl-caps"
            onClick={() => void deleteAccount()}
            title="Supprimer mon compte"
            style={{
              padding: '8px 12px',
              background: 'transparent',
              border: '1px solid rgba(200,51,44,0.35)',
              color: '#c8332c',
              borderRadius: 2,
              cursor: 'pointer',
              fontSize: 9,
            }}
          >
            Supprimer mon compte
          </button>
          <button
            type="button"
            className="yl-caps"
            onClick={logout}
            style={{
              padding: '8px 12px',
              background: 'rgba(200,51,44,0.15)',
              border: '1px solid rgba(200,51,44,0.35)',
              color: '#bfae84',
              borderRadius: 2,
              cursor: 'pointer',
              fontSize: 9,
            }}
          >
            Sortir
          </button>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px 40px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div
          className="yl-zh"
          style={{
            fontSize: 140,
            color: '#4a1417',
            lineHeight: 1,
            position: 'absolute',
            top: '14%',
            textShadow: '0 0 60px rgba(200,51,44,0.3)',
          }}
        >
          财
        </div>

        <div className="yl-caps" style={{ color: '#d4a24c', letterSpacing: '0.35em', marginBottom: 16, position: 'relative', zIndex: 2 }}>
          <span style={{ opacity: 0.5 }}>· · ·</span>
          &nbsp;&nbsp;Nǐ hǎo&nbsp;&nbsp;
          <span style={{ opacity: 0.5 }}>· · ·</span>
        </div>

        <h1
          className="yl-display"
          style={{
            fontSize: 58,
            color: '#f4ead3',
            margin: '0 0 8px',
            fontWeight: 500,
            letterSpacing: '-0.015em',
            textAlign: 'center',
            lineHeight: 1.05,
            position: 'relative',
            zIndex: 2,
          }}
        >
          Apprends. Gagne.
          <br />
          <span className="yl-foil">Double la mise.</span>
        </h1>

        <div
          style={{
            color: '#bfae84',
            fontSize: 14,
            marginTop: 14,
            marginBottom: 38,
            maxWidth: 460,
            textAlign: 'center',
            position: 'relative',
            zIndex: 2,
          }}
        >
          Révise ton vocabulaire chinois, gagne des jetons à chaque bonne réponse, puis tente ta chance au casino impérial.
        </div>

        {publicStatsQ.data ? (
          <div
            className="yl-caps"
            style={{
              color: '#d4a24c',
              fontSize: 11,
              marginBottom: 24,
              letterSpacing: '0.2em',
              textAlign: 'center',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <span style={{ color: '#f0c674', fontSize: 18, fontFamily: 'inherit', fontWeight: 600 }}>
              {publicStatsQ.data.totalReviews.toLocaleString('fr-FR')}
            </span>{' '}
            mots révisés par{' '}
            <span style={{ color: '#f0c674' }}>{publicStatsQ.data.totalUsers.toLocaleString('fr-FR')}</span>{' '}
            apprenants
          </div>
        ) : null}

        <div style={{ display: 'flex', gap: 14, position: 'relative', zIndex: 2 }}>
          <YLButton kind="gold" size="lg" icon={<YlIcons.Book s={14} />} onClick={() => navigate('/review')}>
            Commencer la révision
          </YLButton>
          <YLButton kind="ghost" size="lg" icon={<YlIcons.Cards s={14} />} onClick={() => navigate('/casino')}>
            Visiter le casino
          </YLButton>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
            gap: 14,
            marginTop: 48,
            width: '100%',
            maxWidth: 600,
            position: 'relative',
            zIndex: 2,
          }}
        >
          {[
            {
              k: 'À réviser',
              v: String(d?.wordsDueToday ?? '—'),
              zh: '今日',
              icon: YlIcons.Book,
              accent: '#f0c674',
            },
            {
              k: 'Série',
              v: String(d?.currentStreak ?? '—'),
              suf: 'j',
              zh: '连胜',
              icon: YlIcons.Flame,
              accent: '#c8332c',
            },
            {
              k: 'Chips (7 j.)',
              v: chipsNet >= 0 ? `+${chipsNet}` : `${chipsNet}`,
              zh: '筹码',
              icon: YlIcons.Sparkle,
              accent: '#6dbf9a',
            },
          ].map((t, i) => (
            <div
              key={i}
              style={{
                padding: '16px 18px',
                background: 'linear-gradient(180deg, rgba(43,18,20,0.7), rgba(26,10,11,0.9))',
                border: '1px solid rgba(212,162,76,0.2)',
                borderRadius: 2,
                position: 'relative',
              }}
            >
              <div className="yl-zh" style={{ position: 'absolute', top: 8, right: 10, fontSize: 11, color: '#5c4e33' }}>
                {t.zh}
              </div>
              <div style={{ color: t.accent, marginBottom: 8 }}>
                <t.icon s={13} />
              </div>
              <div className="yl-display yl-mono" style={{ fontSize: 28, color: t.accent, fontWeight: 500, lineHeight: 1 }}>
                {t.v}
                {'suf' in t && t.suf ? <span style={{ fontSize: 13, color: '#8a7953', marginLeft: 2 }}>{t.suf}</span> : null}
              </div>
              <div className="yl-caps" style={{ color: '#8a7953', marginTop: 6 }}>
                {t.k}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: '18px 32px',
          borderTop: '1px solid rgba(212,162,76,0.15)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 2,
          background: 'rgba(11,7,6,0.5)',
        }}
      >
        <div className="yl-caps" style={{ color: '#5c4e33' }}>
          Niv. {level} · {xp.toLocaleString()} pts
        </div>
        <div style={{ flex: 1, maxWidth: 260, margin: '0 20px' }}>
          <YLProgress value={xpProgress} />
        </div>
        <div className="yl-caps" style={{ color: '#5c4e33' }}>
          Prochain palier : {200 - xpInLevel} pts
        </div>
      </div>
    </div>
  )
}
