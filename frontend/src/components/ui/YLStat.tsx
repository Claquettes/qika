import type { ReactNode } from 'react'

type Accent = 'gold' | 'jade' | 'red' | 'fg'

type Props = {
  label: string
  value: ReactNode
  suffix?: string
  accent?: Accent
  icon?: ReactNode
}

const accents: Record<Accent, string> = {
  gold: '#f0c674',
  jade: '#6dbf9a',
  red: '#c8332c',
  fg: '#f4ead3',
}

export function YLStat({ label, value, suffix, accent = 'gold', icon }: Props) {
  return (
    <div
      style={{
        padding: '14px 16px',
        background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))',
        border: '1px solid rgba(212,162,76,0.18)',
        borderRadius: 2,
        position: 'relative',
      }}
    >
      <div
        className="yl-caps"
        style={{ color: '#8a7953', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}
      >
        {icon}
        {label}
      </div>
      <div className="yl-display yl-mono" style={{ fontSize: 28, color: accents[accent], lineHeight: 1, fontWeight: 500 }}>
        {value}
        {suffix ? (
          <span style={{ fontSize: 13, color: '#8a7953', marginLeft: 4 }}>{suffix}</span>
        ) : null}
      </div>
    </div>
  )
}
