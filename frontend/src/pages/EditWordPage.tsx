import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { ConfirmDialog } from '../components/Dialog'
import { PeekHeader } from '../components/PeekHeader'
import { Icon } from '../components/Icon'
import { PronunciationButton } from '../components/PronunciationButton'
import { QueryStatus } from '../components/QueryStatus'
import { WordForm } from '../components/WordForm'
import { useCategories } from '../hooks/useCategories'
import { usePeek } from '../hooks/usePeek'
import { t } from '../i18n'
import { api } from '../services/api'
import { useToast } from '../store/toast'
import type { Word } from '../types/vocabulary'
import { toWordPayload } from '../types/wordForm'
import type { WordFormValues } from '../types/wordForm'
import { nextReviewLabel, plural, successRate } from '../utils/format'

export function EditWordPage() {
  const { id } = useParams()
  const wordQ = useQuery({
    queryKey: ['vocabulary', 'word', id],
    queryFn: async () => (await api.get<Word>(`/vocabulary/${id}`)).data,
  })

  if (wordQ.data) return <EditWordForm key={wordQ.data.id} word={wordQ.data} />
  return (
    <>
      <PeekHeader />
      <div className="peek-body">
        <QueryStatus query={wordQ} rows={5} />
      </div>
    </>
  )
}

function EditWordForm({ word }: { word: Word }) {
  const { close } = usePeek()
  const toast = useToast()
  const queryClient = useQueryClient()
  const categoriesQ = useCategories()
  const [confirming, setConfirming] = useState(false)
  const [values, setValues] = useState<WordFormValues>({
    simplified: word.simplified,
    traditional: word.traditional ?? '',
    pinyinTone: word.pinyinTone,
    pinyinPlain: word.pinyinPlain,
    meaning: word.meaning,
    notes: word.notes ?? '',
    categoryId: word.categoryId,
  })

  const done = (message: string) => {
    setConfirming(false)
    toast(message)
    close()
    // The panel still shows this word while it slides out: mark it stale without refetching it.
    const isThisWord = (key: readonly unknown[]) => key[1] === 'word' && key[2] === word.id
    void queryClient.invalidateQueries({
      queryKey: ['vocabulary'],
      predicate: (q) => !isThisWord(q.queryKey),
    })
    void queryClient.invalidateQueries({
      queryKey: ['vocabulary', 'word', word.id],
      refetchType: 'none',
    })
    void queryClient.invalidateQueries({ queryKey: ['stats-dashboard'] })
  }

  const saveMut = useMutation({
    mutationFn: async () =>
      (await api.patch<Word>(`/vocabulary/${word.id}`, toWordPayload(values))).data,
    onSuccess: (saved) => {
      // Reopening the word must start from what was just saved, not from the older copy.
      queryClient.setQueryData(['vocabulary', 'word', word.id], { ...word, ...saved })
      done(t('Mot enregistré'))
    },
  })
  const deleteMut = useMutation({
    mutationFn: () => api.delete(`/vocabulary/${word.id}`),
    onSuccess: () => done(t('Mot supprimé')),
  })

  return (
    <>
      <PeekHeader>
        <PronunciationButton text={word.simplified} />
        <button
          type="button"
          className="icon-button"
          aria-label={t('Supprimer ce mot')}
          onClick={() => setConfirming(true)}
        >
          <Icon name="trash" />
        </button>
      </PeekHeader>
      <h2 className="sr-only">{t('Modifier le mot')}</h2>
      <WordForm
        values={values}
        categories={categoriesQ.data ?? []}
        pending={saveMut.isPending || deleteMut.isPending}
        error={saveMut.isError ? t('Le mot n’a pas pu être enregistré.') : null}
        onChange={setValues}
        onSubmit={() => saveMut.mutate()}
      >
        <dl className="facts separated">
          <dt>{t('Niveau')}</dt>
          <dd>{word.hskLevel ? `HSK ${word.hskLevel}` : t('Hors HSK')}</dd>
          <dt>{t('Réussite')}</dt>
          <dd>
            {word.timesSeen > 0
              ? t('{rate} sur {reviews}', {
                  rate: successRate(word) ?? '',
                  reviews: plural(word.timesSeen, 'révision'),
                })
              : t('Pas encore révisé')}
          </dd>
          <dt>{t('Prochaine')}</dt>
          <dd>{nextReviewLabel(word)}</dd>
        </dl>
      </WordForm>
      <ConfirmDialog
        open={confirming}
        title={t('Supprimer « {name} » ?', { name: word.simplified })}
        body={t('Le mot et ses révisions seront effacés.')}
        action={t('Supprimer')}
        danger
        pending={deleteMut.isPending}
        error={deleteMut.isError ? t('Le mot n’a pas pu être supprimé.') : null}
        onConfirm={() => deleteMut.mutate()}
        onClose={() => setConfirming(false)}
      />
    </>
  )
}
