import { useQuery } from '@tanstack/react-query'
import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { YLSidebar, YLBottomNav } from './ui'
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
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const BOTTOM_NAV_HEIGHT = 60

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const walletQuery = useQuery({
    queryKey: ['casino-wallet'],
    queryFn: async () => (await api.get<WalletResponse>('/casino/wallet')).data,
    enabled: !isWelcome,
  })

  const chips = walletQuery.data?.chipsBalance ?? 0
  const dollars = walletQuery.data?.dollarsBalance ?? 0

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
    <MobileNavContext.Provider
      value={{
        isMobile,
        openMenu,
        hasBottomNav: isMobile,
        bottomInset: isMobile ? BOTTOM_NAV_HEIGHT : 0,
      }}
    >
      <div
        className={isWelcome ? 'min-h-screen' : 'yl-root yl-bg-velvet'}
        style={{
          minHeight: '100vh',
          display: 'flex',
          position: 'relative',
          paddingBottom: isMobile ? `calc(${BOTTOM_NAV_HEIGHT}px + env(safe-area-inset-bottom, 0px))` : 0,
        }}
      >
        {isMobile ? (
          <>
            {menuOpen ? (
              <button
                type="button"
                aria-label="Fermer le menu"
                onClick={closeMenu}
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
            <aside
              aria-label="Menu principal"
              aria-hidden={!menuOpen}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest('a')) {
                  closeMenu()
                }
              }}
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
                pointerEvents: menuOpen ? 'auto' : 'none',
              }}
            >
              {sidebar}
            </aside>
          </>
        ) : isWelcome ? null : (
          sidebar
        )}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <Outlet />
        </div>
        {isMobile ? <YLBottomNav onMenuClick={openMenu} menuActive={menuOpen} /> : null}
      </div>
    </MobileNavContext.Provider>
  )
}
