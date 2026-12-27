import type { ReactNode } from 'react'
import { t } from '../i18n'
import { hskLevels } from '../types/vocabulary'
import type { Category } from '../types/vocabulary'
import { categoryHue } from '../utils/format'
import { Select } from './Select'

export function Segmented({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: { value: string; label: string; name?: string }[]
  onChange: (value: string) => void
}) {
  const index = options.findIndex((o) => o.value === value)
  return (
    <fieldset className="segmented" style={{ '--count': options.length, '--index': index }}>
      <legend className="sr-only">{label}</legend>
      {options.map((o) => (
        <label key={o.value}>
          <input
            type="radio"
            name={label}
            aria-label={o.name}
            checked={o.value === value}
            onChange={() => onChange(o.value)}
          />
          <span>{o.label}</span>
        </label>
      ))}
    </fieldset>
  )
}

export const HskFilter = (props: { value: string; onChange: (value: string) => void }) => (
  <>
    <p className="setting-title" aria-hidden="true">
      {t('Niveau HSK')}
    </p>
    <Segmented
      label={t('Niveau HSK')}
      options={[
        { value: '', label: t('Tous') },
        ...hskLevels.map((level) => ({
          value: String(level),
          label: String(level),
          name: `HSK ${level}`,
        })),
      ]}
      {...props}
    />
  </>
)

export function SelectRow({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}) {
  return (
    <div className="setting">
      <span aria-hidden="true">{label}</span>
      <Select label={label} value={value} options={options} onChange={onChange} align="end" />
    </div>
  )
}

export function SwitchRow({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <label className="setting">
      <span>{label}</span>
      <input
        type="checkbox"
        role="switch"
        className="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  )
}

export function Slider({
  label,
  value,
  min,
  max,
  valueLabel,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  valueLabel: string
  onChange: (value: number) => void
}) {
  return (
    <label className="slider">
      <span>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={valueLabel}
        style={{ '--value': (value - min) / (max - min) }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <output aria-hidden="true">{valueLabel}</output>
    </label>
  )
}

export function CategoryTag({ category }: { category?: Category }) {
  if (!category) return null
  return (
    <span className="tag" style={{ '--hue': categoryHue(category.id) }}>
      {category.name}
    </span>
  )
}

export function EmptyState({
  title,
  children,
  actions,
}: {
  title: string
  children: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="empty">
      <div className="fan" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <h2>{title}</h2>
      <p className="muted">{children}</p>
      {actions ? <div className="empty-actions">{actions}</div> : null}
    </div>
  )
}
