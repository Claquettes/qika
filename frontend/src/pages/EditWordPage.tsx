import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { QueryStatus } from '../components/QueryStatus'
import { WordForm } from '../components/WordForm'
import { useCategories } from '../hooks/useCategories'
import { api } from '../services/api'
import type { Word } from '../types/vocabulary'
import { toWordPayload } from '../types/wordForm'
import type { WordFormValues } from '../types/wordForm'

export function EditWordPage() {
  const { id } = useParams()
  const wordQ = useQuery({
    queryKey: ['vocabulary', 'word', id],
    queryFn: async () => (await api.get<Word>(`/vocabulary/${id}`)).data,
  })

  return (
    <>
      <h1>Modifier le mot</h1>
      <QueryStatus query={wordQ} />
      {wordQ.data ? <EditWordForm key={wordQ.data.id} word={wordQ.data} /> : null}
    </>
  )
}

function EditWordForm({ word }: { word: Word }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const categoriesQ = useCategories()
  const [values, setValues] = useState<WordFormValues>({
    simplified: word.simplified,
    traditional: word.traditional ?? '',
    pinyinTone: word.pinyinTone,
    pinyinPlain: word.pinyinPlain,
    meaning: word.meaning,
    notes: word.notes ?? '',
    categoryId: word.categoryId,
  })

  const onSuccess = () => {
    navigate('/dictionary')
    queryClient.removeQueries({ queryKey: ['vocabulary', 'word', word.id] })
    void queryClient.invalidateQueries({ queryKey: ['vocabulary'] })
    void queryClient.invalidateQueries({ queryKey: ['stats-dashboard'] })
  }

  const saveMut = useMutation({
    mutationFn: () => api.patch(`/vocabulary/${word.id}`, toWordPayload(values)),
    onSuccess,
  })
  const deleteMut = useMutation({
    mutationFn: () => api.delete(`/vocabulary/${word.id}`),
    onSuccess,
  })
  const pending = saveMut.isPending || deleteMut.isPending

  return (
    <>
      <WordForm
        values={values}
        categories={categoriesQ.data ?? []}
        pending={pending}
        onChange={setValues}
        onSubmit={() => saveMut.mutate()}
        onCancel={() => navigate('/dictionary')}
      />
      {saveMut.isError ? <p role="alert">Le mot n’a pas pu être enregistré.</p> : null}
      <p>
        <button
          type="button"
          disabled={pending}
          onClick={() => {
            if (window.confirm(`Supprimer « ${word.simplified} » et ses révisions ?`)) {
              deleteMut.mutate()
            }
          }}
        >
          Supprimer ce mot
        </button>
      </p>
      {deleteMut.isError ? <p role="alert">Le mot n’a pas pu être supprimé.</p> : null}
    </>
  )
}
