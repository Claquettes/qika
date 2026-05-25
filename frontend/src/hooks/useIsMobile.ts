import { useEffect, useState } from 'react'

/** true lorsque la largeur de la fenêtre est ≤ `maxPx` (défaut 768). */
export function useIsMobile(maxPx = 768) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${maxPx}px)`)
    const apply = () => setIsMobile(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [maxPx])

  return isMobile
}
