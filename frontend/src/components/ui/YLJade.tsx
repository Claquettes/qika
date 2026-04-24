import { useId } from 'react'

type Props = { size?: number }

export function YLJade({ size = 40 }: Props) {
  const gid = useId().replace(/:/g, '')
  const gradId = `jade-${gid}`

  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <defs>
        <radialGradient id={gradId} cx="40%" cy="35%">
          <stop offset="0%" stopColor="#a8d9c2" />
          <stop offset="50%" stopColor="#4a9d7c" />
          <stop offset="100%" stopColor="#2a5a47" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill={`url(#${gradId})`} stroke="#1a3a2c" strokeWidth="0.5" />
      <circle cx="20" cy="20" r="6" fill="#0b0706" stroke="#1a3a2c" strokeWidth="0.4" />
      <circle cx="14" cy="13" r="3" fill="#fff" opacity="0.18" />
    </svg>
  )
}
