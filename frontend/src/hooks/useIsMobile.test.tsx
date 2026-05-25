import { act, renderHook } from '@testing-library/react'
import { useIsMobile } from './useIsMobile'

type Listener = (e: { matches: boolean }) => void

function installMatchMedia(initialMatches: boolean) {
  const listeners = new Set<Listener>()
  let current = initialMatches
  const mql = {
    get matches() {
      return current
    },
    media: '',
    onchange: null,
    addEventListener: (_: string, l: Listener) => listeners.add(l),
    removeEventListener: (_: string, l: Listener) => listeners.delete(l),
    addListener: (l: Listener) => listeners.add(l),
    removeListener: (l: Listener) => listeners.delete(l),
    dispatchEvent: () => false,
  }
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: () => mql,
  })
  return {
    setMatches(v: boolean) {
      current = v
      listeners.forEach((l) => l({ matches: v }))
    },
  }
}

describe('useIsMobile', () => {
  it('initialise via matchMedia (lazy, pas de flash)', () => {
    installMatchMedia(true)
    const { result } = renderHook(() => useIsMobile(768))
    expect(result.current).toBe(true)
  })

  it('renvoie false sur desktop', () => {
    installMatchMedia(false)
    const { result } = renderHook(() => useIsMobile(768))
    expect(result.current).toBe(false)
  })

  it('réagit au changement de media query', () => {
    const ctl = installMatchMedia(false)
    const { result } = renderHook(() => useIsMobile(768))
    expect(result.current).toBe(false)
    act(() => ctl.setMatches(true))
    expect(result.current).toBe(true)
  })
})
