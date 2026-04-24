type Props = {
  width?: number
  opacity?: number
  color?: string
}

export function YLDragon({ width = 400, opacity = 0.08, color = '#d4a24c' }: Props) {
  return (
    <svg width={width} height={width * 0.4} viewBox="0 0 400 160" style={{ opacity }}>
      <g fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round">
        <path d="M20 90 Q 40 70, 70 85 T 130 80 Q 150 60, 180 75 T 240 70 Q 270 55, 310 70 T 380 65" />
        <path d="M370 60 L 385 50 L 395 58 M 385 50 L 380 40 M 395 58 L 390 70" />
        <circle cx="380" cy="55" r="1.5" fill={color} />
        <path d="M30 92 Q 60 100, 90 92 M 90 88 Q 120 95, 150 88 M 150 85 Q 180 92, 210 85 M 210 82 Q 240 88, 270 82 M 270 78 Q 300 84, 330 78" />
        <path d="M50 85 L 48 78 M 110 82 L 108 75 M 170 78 L 168 71 M 230 73 L 228 66" />
      </g>
    </svg>
  )
}
