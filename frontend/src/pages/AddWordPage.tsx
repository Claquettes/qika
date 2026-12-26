import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { ConfirmDialog } from '../components/Dialog'
import { Icon } from '../components/Icon'
import { PeekHeader } from '../components/PeekHeader'
import { WordForm } from '../components/WordForm'
import { useCategories } from '../hooks/useCategories'
import { useDebounced } from '../hooks/useDebounced'
import { usePeek } from '../hooks/usePeek'
import { t } from '../i18n'
import { api } from '../services/api'
import { useToast } from '../store/toast'
import { hskLevels } from '../types/vocabulary'
import type { HskLevel, Suggestion } from '../types/vocabulary'
import { toWordPayload } from '../types/wordForm'
import type { WordFormValues } from '../types/wordForm'
import { plural } from '../utils/format'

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
  const { close } = usePeek()
  const toast = useToast()
  const queryClient = useQueryClient()
  const categoriesQ = useCategories()
  const categories = categoriesQ.data ?? []
  const [input, setInput] = useState('')
  const [values, setValues] = useState<WordFormValues | null>(null)
  const [picked, setPicked] = useState<Suggestion | null>(null)
  const [importLevel, setImportLevel] = useState<HskLevel>(1)
  const [confirming, setConfirming] = useState(false)
  const query = useDebounced(input.trim())

  const suggestQ = useQuery({
    queryKey: ['suggest', query],
    queryFn: async () =>
      (await api.get<Suggestion[]>('/chinese-dictionary/suggest', { params: { query } })).data,
    enabled: query !== '',
    placeholderData: keepPreviousData,
  })
  const suggestions = query ? suggestQ.data : undefined

  const refreshWords = () => {
    void queryClient.invalidateQueries({ queryKey: ['vocabulary'] })
    void queryClient.invalidateQueries({ queryKey: ['stats-dashboard'] })
  }

  const createMut = useMutation({
    mutationFn: (word: WordFormValues) => {
      const fromDictionary = picked?.simplified === word.simplified.trim() ? picked : null
      return api.post('/vocabulary', {
        ...toWordPayload(word),
        hskLevel: fromDictionary?.hskLevel,
        partOfSpeech: fromDictionary?.partOfSpeech,
      })
    },
    onSuccess: () => {
      refreshWords()
      toast('Mot ajouté')
      close()
    },
  })

  const importMut = useMutation({
    mutationFn: async (hskLevel: HskLevel) =>
      (await api.post<ImportResult>('/vocabulary/import-hsk', { hskLevel })).data,
    onSuccess: (result) => {
      refreshWords()
      setConfirming(false)
      toast(
        result.imported > 0
          ? t('HSK {n} : {words}', {
              n: result.hskLevel,
              words: plural(result.imported, 'mot ajouté'),
            })
          : t('Tu as déjà tous les mots HSK {n}', { n: result.hskLevel }),
      )
    },
  })

  const pick = (s: Suggestion) => {
    setPicked(s)
    setValues({
      ...emptyWord,
      simplified: s.simplified,
      traditional: s.traditional ?? '',
      pinyinTone: s.pinyinTone,
      pinyinPlain: s.pinyinPlain,
      meaning: s.meaning,
      categoryId: categories.find((c) => c.name === s.theme)?.id ?? '',
    })
  }

  if (values) {
    return (
      <>
        <PeekHeader
          onBack={() => {
            createMut.reset()
            setPicked(null)
            setValues(null)
          }}
        />
        <h2 className="sr-only">{t('Nouveau mot')}</h2>
        <WordForm
          values={values}
          categories={categories}
          pending={createMut.isPending}
          error={createMut.isError ? t('Le mot n’a pas pu être enregistré.') : null}
          onChange={setValues}
          onSubmit={() => createMut.mutate(values)}
        />
      </>
    )
  }

  return (
    <>
      <PeekHeader />
      <div className="peek-body">
        <h2 className="peek-title">{t('Nouveau mot')}</h2>
        <label className="search">
          <Icon name="search" />
          <input
            type="search"
            aria-label={t('Mot à chercher')}
            placeholder="professeur, 老师, laoshi"
            autoComplete="off"
            autoCapitalize="none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </label>
        {suggestQ.isError ? (
          <p role="alert" className="error">
            {t('La recherche a échoué. Réessaie.')}
          </p>
        ) : null}
        {suggestions?.length === 0 ? (
          <p className="muted hint">{t('Aucun résultat dans les listes HSK.')}</p>
        ) : null}
        <ul className="suggestions" data-stale={suggestQ.isPlaceholderData ? '' : undefined}>
          {(suggestions ?? []).map((s) => (
            <li key={`${s.simplified}-${s.pinyinTone}-${s.hskLevel}`}>
              <button type="button" className="line" onClick={() => pick(s)}>
                <span className="zh" lang="zh-Hans">
                  {s.simplified}
                </span>
                <span className="line-text">
                  <b>{s.meaning}</b>
                  <small>{s.pinyinTone}</small>
                </span>
                <span className="line-end">HSK {s.hskLevel}</span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="by-hand" onClick={() => setValues(emptyWord)}>
          <Icon name="plus" />
          {t('Saisir le mot à la main')}
        </button>

        <section className="import">
          <h3>{t('Importer un niveau entier')}</h3>
          <div>
            {hskLevels.map((level) => (
              <button
                key={level}
                type="button"
                className="button"
                onClick={() => {
                  importMut.reset()
                  setImportLevel(level)
                  setConfirming(true)
                }}
              >
                HSK {level}
              </button>
            ))}
          </div>
          <p className="muted">{t('Les mots que tu as déjà sont ignorés.')}</p>
        </section>
      </div>
      <ConfirmDialog
        open={confirming}
        title={t('Importer HSK {n} ?', { n: importLevel })}
        body={t('Tous les mots du niveau rejoignent ton dictionnaire, prêts à réviser.')}
        action={importMut.isPending ? t('Import en cours…') : t('Importer')}
        pending={importMut.isPending}
        error={importMut.isError ? t('Échec de l’import. Réessaie plus tard.') : null}
        onConfirm={() => importMut.mutate(importLevel)}
        onClose={() => setConfirming(false)}
      />
    </>
  )
}
