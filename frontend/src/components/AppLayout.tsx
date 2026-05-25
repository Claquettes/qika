import { useQuery } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { YLSidebar } from './ui'
import { useAuth } from '../store/auth'
import { api } from '../services/api'
import { MobileNavContext } from '../contexts/MobileNavContext'
import { useIsMobile } from '../hooks/useIsMobile'

type WalletResponse = {
  chipsBalance: number
  dollarsBalance: number
}

export function AppLayout() {
  const { logout } = useAuth()
  const { pathname } = useLocation()
  const isWelcome = pathname === '/welcome'
  const isMobile = useIsMobile(768)
  const [menuOpen, setMenuOpen] = useState(false)
  const openMenu = useCallback(() => setMenuOpen(true), [])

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

  const sidebar = (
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
  )

  return (
    <MobileNavContext.Provider value={{ isMobile, openMenu }}>
      <div className="yl-root yl-bg-velvet" style={{ minHeight: '100vh', display: 'flex', position: 'relative' }}>
        {isMobile ? (
          <>
            {menuOpen ? (
              <button
                type="button"
                aria-label="Fermer le menu"
                onClick={() => setMenuOpen(false)}
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 90,
                  border: 'none',
                  margin: 0,
                  padding: 0,
                  background: 'rgba(0,0,0,0.55)',
                  cursor: 'pointer',
                }}
              />
            ) : null}
            <div
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: 240,
                maxWidth: '86vw',
                zIndex: 100,
                transform: menuOpen ? 'translateX(0)' : 'translateX(-105%)',
                transition: 'transform 220ms ease-out',
                boxShadow: menuOpen ? '8px 0 24px rgba(0,0,0,0.45)' : 'none',
                overflow: 'auto',
              }}
            >
              <div
                onClick={() => setMenuOpen(false)}
                onKeyDown={(e) => e.key === 'Enter' && setMenuOpen(false)}
                role="presentation"
              >
                {sidebar}
              </div>
            </div>
          </>
        ) : (
          sidebar
        )}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <Outlet />
        </div>
      </div>
    </MobileNavContext.Provider>
  )
}
