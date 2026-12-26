import type { FormEvent } from 'react'
import type { Category } from '../types/vocabulary'
import type { WordFormValues } from '../types/wordForm'

const stripTones = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '')

type Props = {
  values: WordFormValues
  categories: Category[]
  pending: boolean
  onChange: (values: WordFormValues) => void
  onSubmit: () => void
  onCancel: () => void
}

export function WordForm({ values, categories, pending, onChange, onSubmit, onCancel }: Props) {
  const submit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={submit}>
      <label>
        Chinois
        <input
          required
          pattern=".*\S.*"
          value={values.simplified}
          onChange={(e) => onChange({ ...values, simplified: e.target.value })}
        />
      </label>
      <label>
        Chinois traditionnel (facultatif)
        <input
          value={values.traditional}
          onChange={(e) => onChange({ ...values, traditional: e.target.value })}
        />
      </label>
      <label>
        Pinyin
        <input
          required
          pattern=".*\S.*"
          value={values.pinyinTone}
          onChange={(e) =>
            onChange({
              ...values,
              pinyinTone: e.target.value,
              pinyinPlain: stripTones(e.target.value),
            })
          }
        />
      </label>
      <label>
        Français
        <input
          required
          pattern=".*\S.*"
          value={values.meaning}
          onChange={(e) => onChange({ ...values, meaning: e.target.value })}
        />
      </label>
      <label>
        Catégorie
        <select
          required
          value={values.categoryId}
          onChange={(e) => onChange({ ...values, categoryId: e.target.value })}
        >
          <option value="">Choisir…</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Notes (facultatif)
        <textarea
          rows={3}
          value={values.notes}
          onChange={(e) => onChange({ ...values, notes: e.target.value })}
        />
      </label>
      <button type="submit" disabled={pending}>
        {pending ? 'Enregistrement…' : 'Enregistrer'}
      </button>{' '}
      <button type="button" onClick={onCancel}>
        Annuler
      </button>
    </form>
  )
}
