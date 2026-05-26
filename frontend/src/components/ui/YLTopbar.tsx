import type { ReactNode } from 'react'
import { useMobileNav } from '../../contexts/MobileNavContext'

type Props = {
  title: string
  zh?: string
  subtitle?: string
  right?: ReactNode
  /**
   * Si défini, le bouton hamburger appelle ce handler.
   * Sinon, fallback automatique sur MobileNavContext si présent.
   */
  onMenuClick?: () => void
  showMenuButton?: boolean
}

export function YLTopbar({ title, zh, subtitle, right, onMenuClick, showMenuButton }: Props) {
  const mobileNav = useMobileNav()
  const handler = onMenuClick ?? (mobileNav?.isMobile ? mobileNav.openMenu : undefined)
  const autoShow = onMenuClick ? true : Boolean(mobileNav?.isMobile) && !mobileNav?.hasBottomNav
  const show = showMenuButton ?? autoShow

  return (
    <div
      style={{
        padding: '14px clamp(12px, 4vw, 28px)',
        borderBottom: '1px solid rgba(212,162,76,0.18)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
        background: 'rgba(11,7,6,0.4)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {show && handler ? (
        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={handler}
          className="yl-caps"
          style={{
            flexShrink: 0,
            width: 40,
            height: 40,
            borderRadius: 2,
            border: '1px solid rgba(212,162,76,0.35)',
            background: 'rgba(11,7,6,0.75)',
            color: '#f0c674',
            cursor: 'pointer',
            fontSize: 18,
            lineHeight: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ☰
        </button>
      ) : null}
      <div style={{ flex: 1, minWidth: 'min(100%, 160px)' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <h1
            className="yl-display"
            style={{
              fontSize: 'clamp(1.1rem, 4.2vw, 1.5rem)',
              color: '#f4ead3',
              margin: 0,
              fontWeight: 500,
              letterSpacing: '-0.01em',
            }}
          >
            {title}
          </h1>
          {zh ? <span className="yl-zh" style={{ fontSize: 'clamp(12px, 3.5vw, 15px)', color: '#8a7953' }}>{zh}</span> : null}
        </div>
        {subtitle ? (
          <div style={{ color: '#8a7953', fontSize: 'clamp(10px, 2.8vw, 12px)', marginTop: 2 }}>{subtitle}</div>
        ) : null}
      </div>
      {right ? <div style={{ flexShrink: 0 }}>{right}</div> : null}
    </div>
  )
}
