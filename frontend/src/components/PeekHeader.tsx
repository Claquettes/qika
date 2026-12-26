import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { usePeek } from '../hooks/usePeek'
import { useIsMobile } from '../hooks/useIsMobile'
import { t } from '../i18n'
import { Icon } from './Icon'

export function PeekHeader({ onBack, children }: { onBack?: () => void; children?: ReactNode }) {
  const { close } = usePeek()
  const isMobile = useIsMobile()
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])

  return (
    <header className="peek-head">
      <button
        ref={ref}
        type="button"
        className="icon-button"
        aria-label={onBack ? t('Retour') : t('Fermer')}
        onClick={onBack ?? close}
      >
        <Icon name={onBack || isMobile ? 'back' : 'close'} size={20} />
      </button>
      <span className="spacer" />
      {children}
    </header>
  )
}
