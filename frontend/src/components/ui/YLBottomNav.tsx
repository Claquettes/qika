import type { ReactElement } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { YlIcons } from './icons'

type NavId = 'welcome' | 'review' | 'dictionary' | 'casino'

type Item = {
  id: NavId
  label: string
  path: string
  icon: (p: { s?: number }) => ReactElement
}

const items: Item[] = [
  { id: 'welcome', label: 'Accueil', path: '/welcome', icon: YlIcons.Home },
  { id: 'review', label: 'Réviser', path: '/review', icon: YlIcons.Book },
  { id: 'dictionary', label: 'Dico', path: '/dictionary', icon: YlIcons.Search },
  { id: 'casino', label: 'Casino', path: '/casino', icon: YlIcons.Cards },
]

function isActive(pathname: string, id: NavId): boolean {
  switch (id) {
    case 'welcome':
      return pathname === '/welcome'
    case 'review':
      return pathname.startsWith('/review')
    case 'dictionary':
      return pathname.startsWith('/dictionary') || pathname.startsWith('/words/')
    case 'casino':
      return pathname.startsWith('/casino')
  }
}

type Props = {
  onMenuClick: () => void
  menuActive?: boolean
}

export function YLBottomNav({ onMenuClick, menuActive }: Props) {
  const { pathname } = useLocation()

  return (
    <nav
      aria-label="Navigation principale"
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 80,
        background: 'linear-gradient(180deg, rgba(11,7,6,0.92), rgba(11,7,6,0.98))',
        borderTop: '1px solid rgba(212,162,76,0.25)',
        backdropFilter: 'blur(10px)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
      }}
    >
      {items.map((it) => {
        const active = isActive(pathname, it.id)
        return (
          <Link
            key={it.id}
            to={it.path}
            aria-current={active ? 'page' : undefined}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              padding: '8px 4px 10px',
              textDecoration: 'none',
              color: active ? '#f0c674' : '#8a7953',
              borderTop: active ? '2px solid #d4a24c' : '2px solid transparent',
              transition: 'color 120ms',
              minHeight: 56,
            }}
          >
            <it.icon s={18} />
            <span
              className="yl-caps"
              style={{ fontSize: 9, fontWeight: active ? 600 : 400, letterSpacing: '0.04em' }}
            >
              {it.label}
            </span>
          </Link>
        )
      })}
      <button
        type="button"
        aria-label="Ouvrir le menu"
        aria-pressed={menuActive ? true : undefined}
        onClick={onMenuClick}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          padding: '8px 4px 10px',
          background: 'transparent',
          border: 'none',
          borderTop: menuActive ? '2px solid #d4a24c' : '2px solid transparent',
          color: menuActive ? '#f0c674' : '#8a7953',
          cursor: 'pointer',
          fontFamily: 'inherit',
          minHeight: 56,
        }}
      >
        <span style={{ fontSize: 18, lineHeight: 1 }}>☰</span>
        <span className="yl-caps" style={{ fontSize: 9, letterSpacing: '0.04em' }}>
          Plus
        </span>
      </button>
    </nav>
  )
}
