import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { t } from '../i18n'
import { Icon } from './Icon'

type Props = {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  /** Opens under this element on desktop. Phones always get a bottom sheet. */
  anchor?: { top: number; right: number } | null
}

export function Dialog({ open, title, onClose, children, anchor }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={anchor ? 'dialog anchored' : 'dialog'}
      style={anchor ? { '--top': `${anchor.top}px`, '--right': `${anchor.right}px` } : undefined}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="dialog-body">
        <header className="dialog-head">
          <h2>{title}</h2>
          <button type="button" className="icon-button" aria-label={t('Fermer')} onClick={onClose}>
            <Icon name="close" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}

type ConfirmProps = {
  open: boolean
  title: string
  body: string
  action: string
  danger?: boolean
  pending?: boolean
  error?: string | null
  onConfirm: () => void
  onClose: () => void
}

export function ConfirmDialog(props: ConfirmProps) {
  const { open, title, body, action, danger, pending, error, onConfirm, onClose } = props
  return (
    <Dialog open={open} title={title} onClose={onClose}>
      <p className="muted">{body}</p>
      {error ? (
        <p role="alert" className="error">
          {error}
        </p>
      ) : null}
      <div className="dialog-actions">
        <button type="button" className="button" onClick={onClose}>
          {t('Annuler')}
        </button>
        <button
          type="button"
          className={danger ? 'button danger' : 'button primary'}
          disabled={pending}
          onClick={onConfirm}
        >
          {action}
        </button>
      </div>
    </Dialog>
  )
}
