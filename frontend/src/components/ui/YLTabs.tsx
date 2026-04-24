type Props = {
  items: string[]
  active: string
  onChange?: (item: string) => void
}

export function YLTabs({ items, active, onChange }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 4,
        padding: 4,
        background: 'rgba(11,7,6,0.6)',
        borderRadius: 999,
        border: '1px solid rgba(212,162,76,0.2)',
        width: 'fit-content',
      }}
    >
      {items.map((it) => (
        <button
          key={it}
          type="button"
          onClick={() => onChange?.(it)}
          className="yl-caps"
          style={{
            padding: '8px 16px',
            borderRadius: 999,
            border: 'none',
            cursor: 'pointer',
            background: active === it ? 'linear-gradient(180deg, #d4a24c, #a87b2d)' : 'transparent',
            color: active === it ? '#1a0a0b' : '#bfae84',
            fontWeight: 600,
            letterSpacing: '0.18em',
            fontSize: 10,
            boxShadow: active === it ? 'inset 0 1px 0 rgba(255,255,255,0.3)' : 'none',
            transition: 'all 120ms',
          }}
        >
          {it}
        </button>
      ))}
    </div>
  )
}
