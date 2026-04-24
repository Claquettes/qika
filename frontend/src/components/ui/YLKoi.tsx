type Props = {
  width?: number
  opacity?: number
  color?: string
}

export function YLKoi({ width = 120, opacity = 0.12, color = '#d4a24c' }: Props) {
  return (
    <svg width={width} height={width * 0.55} viewBox="0 0 120 66" style={{ opacity }}>
      <g fill={color}>
        <path d="M10 33 Q 30 12, 70 18 Q 90 22, 100 33 Q 90 44, 70 48 Q 30 54, 10 33 Z" />
        <path d="M100 33 L 115 20 L 112 33 L 115 46 Z" />
        <circle cx="40" cy="28" r="2" fill="#1a0a0b" />
      </g>
      <g fill="none" stroke="#1a0a0b" strokeWidth="0.8" opacity="0.4">
        <path d="M55 20 Q 60 33, 55 46" />
        <path d="M70 22 Q 76 33, 70 44" />
      </g>
    </svg>
  )
}
