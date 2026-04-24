import { useId } from 'react'

type Props = {
  size?: number
  character?: string
  faded?: boolean
}

export function YLCoin({ size = 40, character = '福', faded = false }: Props) {
  const gid = useId().replace(/:/g, '')
  const gradId = `coin-g-${gid}`
  const c0 = character[0] ?? '福'
  const c1 = character[1]

  return (
    <div
      style={{
        width: size,
        height: size,
        position: 'relative',
        display: 'inline-block',
        filter: faded ? 'saturate(0.3) brightness(0.7)' : 'none',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40">
        <defs>
          <radialGradient id={gradId} cx="50%" cy="35%">
            <stop offset="0%" stopColor="#f0c674" />
            <stop offset="60%" stopColor="#d4a24c" />
            <stop offset="100%" stopColor="#8a6a33" />
          </radialGradient>
        </defs>
        <circle cx="20" cy="20" r="19" fill={`url(#${gradId})`} stroke="#5a4420" strokeWidth="0.6" />
        <circle cx="20" cy="20" r="16" fill="none" stroke="#7a5a28" strokeWidth="0.4" opacity="0.6" />
        <rect x="15.5" y="15.5" width="9" height="9" fill="#1a0a0b" stroke="#5a4420" strokeWidth="0.5" />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: size * 0.28,
          fontFamily: "'Noto Serif SC', serif",
          fontWeight: 700,
          color: '#3a2410',
          pointerEvents: 'none',
        }}
      >
        <span style={{ position: 'absolute', top: size * 0.06, left: '50%', transform: 'translateX(-50%)' }}>{c0}</span>
        {c1 ? (
          <span style={{ position: 'absolute', bottom: size * 0.06, left: '50%', transform: 'translateX(-50%)' }}>{c1}</span>
        ) : null}
      </div>
    </div>
  )
}
