import type { CSSProperties, ReactNode } from 'react'

type Props = {
  children: ReactNode
  style?: CSSProperties
  pad?: number
}

export function YLFrame({ children, style, pad = 24 }: Props) {
  return (
    <div
      style={{
        position: 'relative',
        padding: pad,
        background: 'linear-gradient(180deg, rgba(43,18,20,0.8), rgba(26,10,11,0.95))',
        border: '1px solid rgba(212,162,76,0.22)',
        borderRadius: 2,
        ...style,
      }}
    >
      <div className="yl-corner tl" />
      <div className="yl-corner tr" />
      <div className="yl-corner bl" />
      <div className="yl-corner br" />
      {children}
    </div>
  )
}
