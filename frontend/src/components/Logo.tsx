export function Logo({ height = 28 }: { height?: number }) {
  return (
    <svg className="logo" height={height} viewBox="5 5 178 92" role="img" aria-label="Qika">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="30" cy="54" r="20" />
        <path d="M50 34v58M72 36v38M94 10v64M117 35 95 57M104 49l15 25" />
        <circle cx="158" cy="54" r="20" />
        <path d="M178 34v40" />
      </g>
      <rect
        className="logo-dot"
        x="66"
        y="7"
        width="12"
        height="16"
        rx="2.6"
        transform="rotate(9 72 15)"
      />
    </svg>
  )
}
