import { createContext, useContext } from 'react'

export type MobileNavContextValue = {
  isMobile: boolean
  openMenu: () => void
  /** true when a bottom navigation bar is rendered on mobile (topbar hamburger becomes redundant). */
  hasBottomNav?: boolean
  /** Reserved bottom padding in px to avoid content being hidden by the bottom nav on mobile. */
  bottomInset?: number
}

export const MobileNavContext = createContext<MobileNavContextValue | null>(null)

export function useMobileNav(): MobileNavContextValue | null {
  return useContext(MobileNavContext)
}
