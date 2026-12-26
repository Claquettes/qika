import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Icon } from './Icon'

type Props = {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  /** Side of the button the list lines up with on desktop. Phones get a bottom sheet. */
  align?: 'start' | 'end'
}

const MARGIN = 12
const GAP = 6
const TYPING_MS = 600
const plain = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function Select(props: Props) {
  const { label, value, options, onChange, placeholder, className = '', align = 'start' } = props
  const id = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const layerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const selected = options.findIndex((o) => o.value === value)

  const show = () => {
    setActive(Math.max(selected, 0))
    setOpen(true)
  }
  const choose = (index: number) => {
    setOpen(false)
    if (options[index] && options[index].value !== value) onChange(options[index].value)
  }

  // The layer is a popover, so that it also covers an open dialog.
  useLayoutEffect(() => {
    const layer = layerRef.current
    const button = buttonRef.current
    const list = listRef.current
    if (!open || !layer || !button || !list) return
    layer.showPopover()
    const rect = button.getBoundingClientRect()
    const below = window.innerHeight - rect.bottom - GAP - MARGIN
    const above = rect.top - GAP - MARGIN
    const up = below < Math.min(list.scrollHeight, 240) && above > below
    const left = align === 'end' ? rect.right - list.offsetWidth : rect.left
    const maxLeft = window.innerWidth - list.offsetWidth - MARGIN
    layer.style.setProperty('--left', `${Math.max(MARGIN, Math.min(left, maxLeft))}px`)
    layer.style.setProperty('--top', up ? 'auto' : `${rect.bottom + GAP}px`)
    layer.style.setProperty('--bottom', up ? `${window.innerHeight - rect.top + GAP}px` : 'auto')
    layer.style.setProperty('--room', `${up ? above : below}px`)
    return () => layer.hidePopover()
  }, [open, align])

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [open])

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView?.({ block: 'nearest' })
  }, [open, active])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const typing = Date.now() - typed.current.at < TYPING_MS
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, options.length - 1),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: options.length - 1,
    }
    if (e.key === 'Tab') {
      setOpen(false)
    } else if (e.key === 'Escape') {
      if (!open) return
      e.preventDefault()
      e.stopPropagation()
      setOpen(false)
    } else if (e.key === 'Enter' || (e.key === ' ' && !typing)) {
      e.preventDefault()
      if (open) choose(active)
      else show()
    } else if (e.key in moves) {
      e.preventDefault()
      if (open) setActive(moves[e.key])
      else show()
    } else if (e.key.length === 1) {
      e.preventDefault()
      const text = (typing ? typed.current.text : '') + plain(e.key)
      typed.current = { text, at: Date.now() }
      const match = options.findIndex((o) => plain(o.label).startsWith(text))
      if (!open) show()
      if (match >= 0) setActive(match)
    }
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        className={`select ${className}`}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        data-unset={selected < 0 ? '' : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onKeyUp={(e) => {
          // Firefox clicks a button when the space bar is released.
          if (e.key === ' ') e.preventDefault()
        }}
      >
        <span>{options[selected]?.label ?? placeholder}</span>
        <Icon name="chevron" />
      </button>
      <div
        ref={layerRef}
        popover="manual"
        className="select-layer"
        aria-hidden={!open}
        // Keeps the focus on the button.
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => {
          e.stopPropagation()
          if (e.target === e.currentTarget) setOpen(false)
        }}
      >
        <div className="select-panel">
          <p aria-hidden="true">{label}</p>
          <ul ref={listRef} id={`${id}-list`} role="listbox" aria-label={label}>
            {options.map((o, i) => (
              <li
                key={o.value}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === selected}
                data-active={i === active ? '' : undefined}
                onPointerMove={() => setActive(i)}
                onClick={() => choose(i)}
              >
                <span>{o.label}</span>
                {i === selected ? <Icon name="check" size={16} /> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
