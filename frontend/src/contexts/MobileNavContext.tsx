import { createContext, useContext } from 'react'

export type MobileNavContextValue = {
  isMobile: boolean
  openMenu: () => void
}

export const MobileNavContext = createContext<MobileNavContextValue | null>(null)

export function useMobileNav(): MobileNavContextValue | null {
  return useContext(MobileNavContext)
}
