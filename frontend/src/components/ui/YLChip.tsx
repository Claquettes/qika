import { useId } from 'react'

type ChipColor = 'red' | 'gold' | 'jade' | 'black' | 'blue'

type Props = {
  value?: number
  size?: number
  color?: ChipColor
}

const PALETTE: Record<
  ChipColor,
  { main: string; edge: string; accent: string }
> = {
  red: { main: '#a82a26', edge: '#6a1a18', accent: '#f0c674' },
  gold: { main: '#d4a24c', edge: '#8a6a33', accent: '#2a0a0c' },
  jade: { main: '#4a9d7c', edge: '#2a5a47', accent: '#f0c674' },
  black: { main: '#1a0f10', edge: '#0b0706', accent: '#d4a24c' },
  blue: { main: '#2a5a8c', edge: '#1a3a5c', accent: '#f0c674' },
}

export function YLChip({ value = 100, size = 56, color = 'red' }: Props) {
  const colors = PALETTE[color] ?? PALETTE.red
  const pid = useId().replace(/:/g, '')
  const stripeId = `stripe-${pid}`

  return (
    <div style={{ width: size, height: size, position: 'relative', display: 'inline-block' }}>
      <svg width={size} height={size} viewBox="0 0 60 60">
        <defs>
          <pattern id={stripeId} patternUnits="userSpaceOnUse" width="60" height="60" patternTransform="rotate(0)">
            <rect width="60" height="60" fill={colors.main} />
            <g fill={colors.accent}>
              <rect x="27" y="0" width="6" height="7" />
              <rect x="27" y="53" width="6" height="7" />
              <rect x="0" y="27" width="7" height="6" />
              <rect x="53" y="27" width="7" height="6" />
              <rect x="10" y="6" width="6" height="7" transform="rotate(45 13 9.5)" />
              <rect x="44" y="6" width="6" height="7" transform="rotate(-45 47 9.5)" />
              <rect x="10" y="47" width="6" height="7" transform="rotate(-45 13 50.5)" />
              <rect x="44" y="47" width="6" height="7" transform="rotate(45 47 50.5)" />
            </g>
          </pattern>
        </defs>
        <circle cx="30" cy="30" r="29" fill={colors.edge} />
        <circle cx="30" cy="30" r="27" fill={`url(#${stripeId})`} />
        <circle cx="30" cy="30" r="20" fill={colors.edge} />
        <circle cx="30" cy="30" r="18" fill={colors.main} />
        <circle cx="30" cy="30" r="18" fill="none" stroke={colors.accent} strokeWidth="0.6" opacity="0.8" />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: colors.accent,
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 600,
          fontSize: size * 0.3,
          textShadow: '0 1px 2px rgba(0,0,0,0.5)',
          pointerEvents: 'none',
        }}
      >
        {value}
      </div>
    </div>
  )
}
