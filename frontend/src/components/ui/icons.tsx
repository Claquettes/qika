import type { SVGProps } from 'react'

export type YlIconProps = SVGProps<SVGSVGElement> & { s?: number }

export const YlIcons = {
  Home: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...rest}>
        <path d="M3 9l7-6 7 6v8a1 1 0 01-1 1h-4v-5H8v5H4a1 1 0 01-1-1V9z" />
      </svg>
    )
  },
  Book: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...rest}>
        <path d="M3 4a1 1 0 011-1h5v14H4a1 1 0 01-1-1V4zM17 4a1 1 0 00-1-1h-5v14h5a1 1 0 001-1V4z" />
      </svg>
    )
  },
  Cards: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...rest}>
        <rect x="3" y="5" width="10" height="13" rx="1" />
        <path d="M7 5V3a1 1 0 011-1h8a1 1 0 011 1v11l-4 1" />
      </svg>
    )
  },
  Chart: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...rest}>
        <path d="M3 17h14M6 13v-3M10 13V7M14 13v-5" />
      </svg>
    )
  },
  Tag: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...rest}>
        <path d="M3 3h7l7 7-7 7-7-7V3z" />
        <circle cx="7" cy="7" r="1" fill="currentColor" />
      </svg>
    )
  },
  Plus: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...rest}>
        <path d="M10 4v12M4 10h12" />
      </svg>
    )
  },
  Search: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...rest}>
        <circle cx="9" cy="9" r="5" />
        <path d="M13 13l4 4" />
      </svg>
    )
  },
  Flame: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="currentColor" {...rest}>
        <path d="M10 2c1 3 4 4 4 8a4 4 0 01-8 0c0-1 .5-2 1-3 .5 1 1 1.5 2 1.5 0-2-1-3 1-6.5z" />
      </svg>
    )
  },
  Arrow: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...rest}>
        <path d="M4 10h12M11 5l5 5-5 5" />
      </svg>
    )
  },
  Speaker: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...rest}>
        <path d="M3 7v6h3l4 3V4L6 7H3z" />
        <path d="M13 7c1 1 1 5 0 6M15 5c2 2 2 8 0 10" />
      </svg>
    )
  },
  Check: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...rest}>
        <path d="M4 10l4 4 8-9" />
      </svg>
    )
  },
  X: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...rest}>
        <path d="M5 5l10 10M15 5L5 15" />
      </svg>
    )
  },
  Dice: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...rest}>
        <rect x="3" y="3" width="14" height="14" rx="2" />
        <circle cx="7" cy="7" r="1" fill="currentColor" />
        <circle cx="13" cy="13" r="1" fill="currentColor" />
        <circle cx="10" cy="10" r="1" fill="currentColor" />
      </svg>
    )
  },
  Chevron: (p: YlIconProps) => {
    const { s = 12, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...rest}>
        <path d="M4 3l3 3-3 3" />
      </svg>
    )
  },
  Sparkle: (p: YlIconProps) => {
    const { s = 14, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 14 14" fill="currentColor" {...rest}>
        <path d="M7 1l1 4 4 1-4 1-1 4-1-4-4-1 4-1 1-4z" />
      </svg>
    )
  },
  Eye: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={s} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...rest}>
        <path d="M1 10s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6z" />
        <circle cx="10" cy="10" r="2.5" />
      </svg>
    )
  },
  Lantern: (p: YlIconProps) => {
    const { s = 16, ...rest } = p
    return (
      <svg width={s} height={20} viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...rest}>
        <path d="M8 1v2M8 17v2" />
        <ellipse cx="8" cy="10" rx="6" ry="7" fill="currentColor" fillOpacity="0.15" />
        <path d="M2 10h12M4 6h8M4 14h8" />
      </svg>
    )
  },
}
