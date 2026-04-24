import type { CSSProperties, MouseEvent, ReactNode } from 'react'

type ButtonKind = 'gold' | 'red' | 'ghost' | 'ink'
type ButtonSize = 'sm' | 'md' | 'lg'

type Props = {
  kind?: ButtonKind
  children: ReactNode
  icon?: ReactNode
  size?: ButtonSize
  onClick?: () => void
  style?: CSSProperties
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const sizes: Record<ButtonSize, { pad: string; fs: number }> = {
  sm: { pad: '6px 12px', fs: 12 },
  md: { pad: '10px 18px', fs: 13 },
  lg: { pad: '14px 26px', fs: 14 },
}

const kinds: Record<ButtonKind, CSSProperties> = {
  gold: {
    background: 'linear-gradient(180deg, #f0c674 0%, #d4a24c 50%, #a87b2d 100%)',
    color: '#1a0a0b',
    border: '1px solid #8a6a33',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4), 0 2px 6px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,162,76,0.4)',
  },
  red: {
    background: 'linear-gradient(180deg, #c8332c 0%, #8a1e1a 100%)',
    color: '#f4ead3',
    border: '1px solid #4a1417',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 2px 6px rgba(0,0,0,0.4)',
  },
  ghost: {
    background: 'rgba(212,162,76,0.05)',
    color: '#d4a24c',
    border: '1px solid rgba(212,162,76,0.3)',
    boxShadow: 'none',
  },
  ink: {
    background: 'linear-gradient(180deg, #2b1214, #1a0a0b)',
    color: '#f4ead3',
    border: '1px solid rgba(212,162,76,0.25)',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
  },
}

export function YLButton({ kind = 'gold', children, icon, size = 'md', onClick, style, disabled, type = 'button' }: Props) {
  const sz = sizes[size]

  const press = (e: MouseEvent<HTMLButtonElement>, y: number) => {
    e.currentTarget.style.transform = `translateY(${y}px)`
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="yl-caps"
      style={{
        padding: sz.pad,
        fontSize: sz.fs,
        borderRadius: 4,
        cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        opacity: disabled ? 0.5 : 1,
        fontWeight: 600,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        transition: 'transform 100ms var(--ease-out), filter 120ms',
        ...kinds[kind],
        ...style,
      }}
      onMouseDown={(e) => press(e, 1)}
      onMouseUp={(e) => press(e, 0)}
      onMouseLeave={(e) => press(e, 0)}
    >
      {icon}
      {children}
    </button>
  )
}
