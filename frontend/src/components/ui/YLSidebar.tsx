import type { ReactElement, ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { YLCoin } from './YLCoin'
import { YLJade } from './YLJade'
import { YLSeal } from './YLSeal'
import { YlIcons } from './icons'

type NavId = 'welcome' | 'review' | 'dashboard' | 'dictionary' | 'categories' | 'casino' | 'stats'

type Item =
  | { id: 'divider' }
  | {
      id: NavId
      label: string
      zh: string
      path: string
      icon: (p: { s?: number }) => ReactElement
    }

const items: Item[] = [
  { id: 'welcome', label: 'Accueil', zh: '首页', path: '/welcome', icon: YlIcons.Home },
  { id: 'review', label: 'Réviser', zh: '复习', path: '/review', icon: YlIcons.Book },
  { id: 'dashboard', label: 'Tableau', zh: '仪表', path: '/dashboard', icon: YlIcons.Chart },
  { id: 'dictionary', label: 'Dictionnaire', zh: '词典', path: '/dictionary', icon: YlIcons.Search },
  { id: 'categories', label: 'Catégories', zh: '分类', path: '/categories', icon: YlIcons.Tag },
  { id: 'divider' },
  { id: 'casino', label: 'Casino', zh: '赌场', path: '/casino', icon: YlIcons.Cards },
  { id: 'stats', label: 'Statistiques', zh: '统计', path: '/stats', icon: YlIcons.Chart },
]

function isNavActive(pathname: string, id: NavId): boolean {
  switch (id) {
    case 'welcome':
      return pathname === '/welcome'
    case 'review':
      return pathname.startsWith('/review')
    case 'dashboard':
      return pathname.startsWith('/dashboard')
    case 'dictionary':
      return pathname.startsWith('/dictionary') || pathname.startsWith('/words/')
    case 'categories':
      return pathname.startsWith('/categories')
    case 'casino':
      return pathname.startsWith('/casino')
    case 'stats':
      return pathname.startsWith('/stats')
    default:
      return false
  }
}

type Props = {
  chips: number
  dollars: number
  footer?: ReactNode
}

export function YLSidebar({ chips, dollars, footer }: Props) {
  const { pathname } = useLocation()

  return (
    <div
      style={{
        width: 220,
        height: '100%',
        flexShrink: 0,
        background: 'linear-gradient(180deg, #120607 0%, #0b0706 100%)',
        borderRight: '1px solid rgba(212,162,76,0.18)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 14px',
      }}
    >
      <Link to="/welcome" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div style={{ padding: '4px 10px 22px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <YLSeal text="玉" size={32} rotate={-4} />
          <div>
            <div
              className="yl-display"
              style={{ color: '#f0c674', fontSize: 19, lineHeight: 1, fontWeight: 600, letterSpacing: '0.02em' }}
            >
              YùLóng
            </div>
            <div className="yl-caps" style={{ color: '#8a7953', fontSize: 9, marginTop: 3 }}>
              玉龙 · Révise & Parie
            </div>
          </div>
        </div>
      </Link>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map((it, i) =>
          it.id === 'divider' ? (
            <div key={i} style={{ margin: '12px 4px 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: 'linear-gradient(90deg, transparent, rgba(212,162,76,0.25), transparent)',
                }}
              />
              <span className="yl-zh" style={{ color: '#5c4e33', fontSize: 11 }}>
                赌
              </span>
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: 'linear-gradient(90deg, transparent, rgba(212,162,76,0.25), transparent)',
                }}
              />
            </div>
          ) : (
            <Link
              key={it.id}
              to={it.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                background: isNavActive(pathname, it.id) ? 'linear-gradient(90deg, rgba(212,162,76,0.14), transparent)' : 'transparent',
                border: 'none',
                borderLeft: isNavActive(pathname, it.id) ? '2px solid #d4a24c' : '2px solid transparent',
                color: isNavActive(pathname, it.id) ? '#f0c674' : '#bfae84',
                cursor: 'pointer',
                fontFamily: 'inherit',
                textAlign: 'left',
                transition: 'all 120ms',
                textDecoration: 'none',
              }}
            >
              <it.icon s={15} />
              <span style={{ flex: 1, fontSize: 13, fontWeight: isNavActive(pathname, it.id) ? 500 : 400 }}>{it.label}</span>
              <span className="yl-zh" style={{ fontSize: 10, color: '#5c4e33' }}>
                {it.zh}
              </span>
            </Link>
          ),
        )}
      </div>

      <div style={{ padding: '14px 10px 4px', borderTop: '1px solid rgba(212,162,76,0.15)' }}>
        <div className="yl-caps" style={{ color: '#5c4e33', marginBottom: 10, fontSize: 9 }}>
          Portefeuille
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <YLCoin size={22} character="财" />
            <span className="yl-caps" style={{ fontSize: 9, color: '#8a7953' }}>
              Chips
            </span>
          </div>
          <span className="yl-mono" style={{ color: '#f0c674', fontSize: 13 }}>
            {chips.toLocaleString()}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <YLJade size={22} />
            <span className="yl-caps" style={{ fontSize: 9, color: '#8a7953' }}>
              Dollars
            </span>
          </div>
          <span className="yl-mono" style={{ color: '#6dbf9a', fontSize: 13 }}>
            $
            {Number(dollars).toLocaleString(undefined, {
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
        {footer ? <div style={{ marginTop: 12 }}>{footer}</div> : null}
      </div>
    </div>
  )
}
