import { YLCoin } from './YLCoin'
import { YLJade } from './YLJade'

type Props = {
  chips: number
  dollars: number
  size?: 'sm' | 'md'
}

export function YLBalance({ chips, dollars, size = 'md' }: Props) {
  const small = size === 'sm'
  return (
    <div
      style={{
        display: 'flex',
        gap: small ? 6 : 10,
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
        rowGap: 6,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: small ? '4px 10px 4px 4px' : '6px 14px 6px 6px',
          background: 'linear-gradient(180deg, #2b1214, #1a0a0b)',
          border: '1px solid rgba(212,162,76,0.3)',
          borderRadius: 999,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
        }}
      >
        <YLCoin size={small ? 22 : 28} character="财" />
        <span className="yl-mono" style={{ color: '#f0c674', fontSize: small ? 12 : 14, fontWeight: 600 }}>
          {chips.toLocaleString()}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: small ? '4px 10px 4px 4px' : '6px 14px 6px 6px',
          background: 'linear-gradient(180deg, #1a2b24, #0f1a16)',
          border: '1px solid rgba(74,157,124,0.35)',
          borderRadius: 999,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
        }}
      >
        <YLJade size={small ? 22 : 28} />
        <span className="yl-mono" style={{ color: '#6dbf9a', fontSize: small ? 12 : 14, fontWeight: 600 }}>
          ${dollars.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  )
}
