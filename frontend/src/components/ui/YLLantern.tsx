type Props = {
  size?: number
  label?: string
  glow?: boolean
}

export function YLLantern({ size = 48, label, glow = true }: Props) {
  return (
    <div style={{ width: size, textAlign: 'center', display: 'inline-block' }}>
      <div style={{ width: 2, height: size * 0.15, background: '#5a4420', margin: '0 auto' }} />
      <div
        style={{
          width: size,
          height: size * 0.9,
          borderRadius: '50% / 40%',
          background: 'radial-gradient(ellipse at 40% 35%, #ff6a4a 0%, #c8332c 50%, #6b1a1e 100%)',
          border: '1.5px solid #5a0a0e',
          position: 'relative',
          boxShadow: glow
            ? '0 0 24px rgba(200,51,44,0.5), inset 0 -6px 12px rgba(0,0,0,0.5)'
            : 'inset 0 -6px 12px rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#f0c674',
          fontFamily: "'Noto Serif SC', serif",
          fontSize: size * 0.35,
          fontWeight: 700,
        }}
      >
        {label ?? '福'}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: '#5a4420' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: '#5a4420' }} />
      </div>
      <div
        style={{
          width: 10,
          height: size * 0.25,
          margin: '0 auto',
          background: 'linear-gradient(180deg, #d4a24c, transparent)',
          clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)',
        }}
      />
    </div>
  )
}
