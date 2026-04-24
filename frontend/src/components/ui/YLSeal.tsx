type Props = {
  text?: string
  size?: number
  rotate?: number
}

export function YLSeal({ text = '福', size = 48, rotate = -6 }: Props) {
  return (
    <div
      style={{
        width: size,
        height: size,
        background: '#c8332c',
        color: '#f4ead3',
        fontFamily: "'Noto Serif SC', serif",
        fontWeight: 900,
        fontSize: size * 0.55,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `rotate(${rotate}deg)`,
        border: `${Math.max(1, size * 0.05)}px solid #c8332c`,
        boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
        fontFeatureSettings: '"tnum"',
        letterSpacing: '-0.05em',
        textShadow: '0 0 2px rgba(255,255,255,0.1)',
        filter: 'drop-shadow(0 0 0.5px rgba(0,0,0,0.2))',
        clipPath: 'polygon(0 2%, 3% 0, 97% 1%, 100% 4%, 99% 98%, 96% 100%, 2% 99%, 0 96%)',
      }}
    >
      {text}
    </div>
  )
}
