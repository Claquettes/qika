import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { QueryStatus } from '../components/QueryStatus'
import { WordForm } from '../components/WordForm'
import { useCategories } from '../hooks/useCategories'
import { api } from '../services/api'
import type { HskLevel, Suggestion } from '../types/vocabulary'
import { toWordPayload } from '../types/wordForm'
import type { WordFormValues } from '../types/wordForm'

type ImportResult = { hskLevel: HskLevel; imported: number; skipped: number; total: number }

const emptyWord: WordFormValues = {
  simplified: '',
  traditional: '',
  pinyinTone: '',
  pinyinPlain: '',
  meaning: '',
  notes: '',
  categoryId: '',
}

export function AddWordPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const categoriesQ = useCategories()
  const categories = categoriesQ.data ?? []
  const [query, setQuery] = useState('')
  const [hskFilter, setHskFilter] = useState('')
  const [values, setValues] = useState(emptyWord)
  const [picked, setPicked] = useState<Suggestion | null>(null)

  const refreshWords = () => {
    void queryClient.invalidateQueries({ queryKey: ['vocabulary'] })
    void queryClient.invalidateQueries({ queryKey: ['stats-dashboard'] })
  }

  const suggestMut = useMutation({
    mutationFn: async () =>
      (
        await api.get<Suggestion[]>('/chinese-dictionary/suggest', {
          params: { query: query.trim(), hskLevel: hskFilter || undefined },
        })
      ).data,
  })

  const createMut = useMutation({
    mutationFn: () => {
      const fromDictionary = picked?.simplified === values.simplified.trim() ? picked : null
      return api.post('/vocabulary', {
        ...toWordPayload(values),
        hskLevel: fromDictionary?.hskLevel,
        partOfSpeech: fromDictionary?.partOfSpeech,
      })
    },
    onSuccess: () => {
      refreshWords()
      navigate('/dictionary')
    },
  })

  const importMut = useMutation({
    mutationFn: async (hskLevel: HskLevel) =>
      (await api.post<ImportResult>('/vocabulary/import-hsk', { hskLevel })).data,
    onSuccess: refreshWords,
  })

  const suggest = (e: FormEvent) => {
    e.preventDefault()
    if (query.trim()) suggestMut.mutate()
  }

  const pick = (s: Suggestion) => {
    setPicked(s)
    setValues({
      ...values,
      simplified: s.simplified,
      traditional: s.traditional ?? '',
      pinyinTone: s.pinyinTone,
      pinyinPlain: s.pinyinPlain,
      meaning: s.meaning,
      categoryId: categories.find((c) => c.name === s.theme)?.id ?? values.categoryId,
    })
  }

  return (
    <>
      <h1>Ajouter un mot</h1>

      <h2>Importer un niveau HSK complet</h2>
      <p>Les mots déjà présents sont ignorés.</p>
      {([1, 2, 3] as HskLevel[]).map((level) => (
        <button
          key={level}
          type="button"
          disabled={importMut.isPending}
          onClick={() => {
            if (window.confirm(`Importer tout le vocabulaire HSK ${level} ?`)) {
              importMut.mutate(level)
            }
          }}
        >
          Importer HSK {level}
        </button>
      ))}
      {importMut.isPending ? <p role="status">Import en cours…</p> : null}
      {importMut.data ? (
        <p role="status">
          HSK {importMut.data.hskLevel} : {importMut.data.imported} ajoutés,{' '}
          {importMut.data.skipped} déjà présents.
        </p>
      ) : null}
      {importMut.isError ? <p role="alert">Échec de l’import. Réessaie plus tard.</p> : null}

      <h2>Chercher dans le dictionnaire</h2>
      <form onSubmit={suggest}>
        <label>
          Mot à chercher
          <input
            placeholder="professeur, 老师, laoshi…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          Niveau
          <select value={hskFilter} onChange={(e) => setHskFilter(e.target.value)}>
            <option value="">Tous</option>
            <option value="1">HSK 1</option>
            <option value="2">HSK 2</option>
            <option value="3">HSK 3</option>
          </select>
        </label>
        <button type="submit" disabled={suggestMut.isPending}>
          Suggestions
        </button>
      </form>
      {suggestMut.isError ? <p role="alert">La recherche a échoué. Réessaie.</p> : null}
      {suggestMut.data?.length === 0 ? <p>Aucun résultat.</p> : null}
      <ul>
        {(suggestMut.data ?? []).map((s) => (
          <li key={`${s.simplified}-${s.pinyinTone}-${s.hskLevel}`}>
            <button type="button" onClick={() => pick(s)}>
              {s.simplified} ({s.pinyinTone}) : {s.meaning} · HSK {s.hskLevel}
            </button>
          </li>
        ))}
      </ul>

      <h2>Le mot</h2>
      <QueryStatus query={categoriesQ} />
      <WordForm
        values={values}
        categories={categories}
        pending={createMut.isPending}
        onChange={setValues}
        onSubmit={() => createMut.mutate()}
        onCancel={() => navigate('/dictionary')}
      />
      {createMut.isError ? <p role="alert">Le mot n’a pas pu être enregistré.</p> : null}
    </>
  )
}
