import { useQuery } from '@tanstack/react-query'
import { Outlet, useLocation } from 'react-router-dom'
import { YLSidebar } from './ui'
import { useAuth } from '../store/auth'
import { api } from '../services/api'

type WalletResponse = {
  chipsBalance: number
  dollarsBalance: number
}

export function AppLayout() {
  const { logout } = useAuth()
  const { pathname } = useLocation()
  const isWelcome = pathname === '/welcome'

  const walletQuery = useQuery({
    queryKey: ['casino-wallet'],
    queryFn: async () => (await api.get<WalletResponse>('/casino/wallet')).data,
    enabled: !isWelcome,
  })

  const chips = walletQuery.data?.chipsBalance ?? 0
  const dollars = walletQuery.data?.dollarsBalance ?? 0

  if (isWelcome) {
    return (
      <div className="min-h-screen">
        <Outlet />
      </div>
    )
  }

  return (
    <div className="yl-root yl-bg-velvet" style={{ minHeight: '100vh', display: 'flex' }}>
      <YLSidebar
        chips={chips}
        dollars={dollars}
        footer={
          <button
            type="button"
            className="yl-caps"
            onClick={logout}
            style={{
              width: '100%',
              padding: '8px 10px',
              background: 'rgba(200,51,44,0.12)',
              border: '1px solid rgba(200,51,44,0.35)',
              color: '#bfae84',
              borderRadius: 2,
              cursor: 'pointer',
              fontSize: 9,
            }}
          >
            Déconnexion
          </button>
        }
      />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </div>
    </div>
  )
}
