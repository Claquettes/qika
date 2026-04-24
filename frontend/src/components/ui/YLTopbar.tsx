import type { ReactNode } from 'react'

type Props = {
  title: string
  zh?: string
  subtitle?: string
  right?: ReactNode
}

export function YLTopbar({ title, zh, subtitle, right }: Props) {
  return (
    <div
      style={{
        padding: '18px 28px',
        borderBottom: '1px solid rgba(212,162,76,0.18)',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        background: 'rgba(11,7,6,0.4)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <h1
            className="yl-display"
            style={{
              fontSize: 24,
              color: '#f4ead3',
              margin: 0,
              fontWeight: 500,
              letterSpacing: '-0.01em',
            }}
          >
            {title}
          </h1>
          {zh ? <span className="yl-zh" style={{ fontSize: 15, color: '#8a7953' }}>{zh}</span> : null}
        </div>
        {subtitle ? <div style={{ color: '#8a7953', fontSize: 12, marginTop: 2 }}>{subtitle}</div> : null}
      </div>
      {right}
    </div>
  )
}
