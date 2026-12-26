import { useState } from 'react'
import type { ReactNode } from 'react'
import { t } from '../i18n'
import type { Category } from '../types/vocabulary'
import type { WordFormValues } from '../types/wordForm'
import { Select } from './Select'

const stripTones = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '')

type Props = {
  values: WordFormValues
  categories: Category[]
  pending: boolean
  error?: string | null
  onChange: (values: WordFormValues) => void
  onSubmit: () => void
  children?: ReactNode
}

export function WordForm(props: Props) {
  const { values, categories, pending, error, onChange, onSubmit, children } = props
  const [submitted, setSubmitted] = useState(false)
  const message = submitted && !values.categoryId ? t('Choisis une catégorie.') : error
  const set = (patch: Partial<WordFormValues>) => onChange({ ...values, ...patch })

  return (
    <form
      className="word-form"
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
        if (values.categoryId) onSubmit()
      }}
    >
      <div className="peek-body">
        <input
          className="title-input zh"
          lang="zh-Hans"
          aria-label={t('Chinois')}
          placeholder="汉字"
          required
          pattern=".*\S.*"
          autoComplete="off"
          value={values.simplified}
          onChange={(e) => set({ simplified: e.target.value })}
        />
        <input
          className="subtitle-input"
          aria-label="Pinyin"
          placeholder="Pinyin"
          required
          pattern=".*\S.*"
          autoComplete="off"
          autoCapitalize="none"
          value={values.pinyinTone}
          onChange={(e) =>
            set({ pinyinTone: e.target.value, pinyinPlain: stripTones(e.target.value) })
          }
        />
        <div className="props">
          <label className="prop">
            <span>{t('Français')}</span>
            <input
              placeholder={t('Traduction')}
              required
              pattern=".*\S.*"
              autoComplete="off"
              value={values.meaning}
              onChange={(e) => set({ meaning: e.target.value })}
            />
          </label>
          <div className="prop">
            <span aria-hidden="true">{t('Catégorie')}</span>
            <Select
              label={t('Catégorie')}
              placeholder={t('Choisir')}
              value={values.categoryId}
              options={categories.map((c) => ({ value: c.id, label: c.name }))}
              onChange={(categoryId) => set({ categoryId })}
            />
          </div>
          <label className="prop">
            <span>{t('Traditionnel')}</span>
            <input
              lang="zh-Hant"
              placeholder={t('Facultatif')}
              autoComplete="off"
              value={values.traditional}
              onChange={(e) => set({ traditional: e.target.value })}
            />
          </label>
          <label className="prop">
            <span>{t('Notes')}</span>
            <textarea
              rows={1}
              placeholder={t('Ajouter une note')}
              value={values.notes}
              onChange={(e) => set({ notes: e.target.value })}
            />
          </label>
        </div>
        {children}
      </div>
      <footer className="peek-foot">
        {message ? (
          <p role="alert" className="error">
            {message}
          </p>
        ) : null}
        <button type="submit" className="button primary" disabled={pending}>
          {pending ? t('Enregistrement…') : t('Enregistrer')}
        </button>
      </footer>
    </form>
  )
}
