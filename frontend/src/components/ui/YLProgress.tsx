type Props = {
  value?: number
  height?: number
  showGlow?: boolean
}

export function YLProgress({ value = 0.5, height = 6, showGlow = false }: Props) {
  return (
    <div
      style={{
        width: '100%',
        height,
        background: 'rgba(11,7,6,0.8)',
        borderRadius: 999,
        overflow: 'hidden',
        border: '1px solid rgba(212,162,76,0.2)',
        boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.6)',
      }}
    >
      <div
        style={{
          width: `${Math.min(100, value * 100)}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #a87b2d, #d4a24c 50%, #f0c674)',
          borderRadius: 999,
          boxShadow: showGlow ? '0 0 8px rgba(240,198,116,0.7)' : 'none',
          transition: 'width 600ms var(--ease-emph)',
        }}
      />
    </div>
  )
}
