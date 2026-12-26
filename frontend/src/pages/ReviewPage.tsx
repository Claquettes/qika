import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { PronunciationButton } from '../components/PronunciationButton'
import { QueryStatus } from '../components/QueryStatus'
import { useCategories } from '../hooks/useCategories'
import { api } from '../services/api'
import { speakChinese } from '../services/speech'
import { modeLabels, ratingLabels } from '../types/review'
import type { ReviewMode, ReviewRating } from '../types/review'
import type { Word } from '../types/vocabulary'

type Filters = { mode: ReviewMode; categoryId: string; hskLevel: string; training: boolean }

const playsAudioFirst = (mode: ReviewMode) =>
  mode === 'CHINESE_TO_FRENCH' || mode === 'CHINESE_TO_ENGLISH' || mode === 'AUDIO_TO_MEANING'

function question(mode: ReviewMode, word: Word) {
  if (mode === 'FRENCH_TO_CHINESE') return word.meaning
  if (mode === 'PINYIN_TO_CHINESE') return word.pinyinTone
  if (mode === 'AUDIO_TO_MEANING') return 'Écoute le mot'
  return word.simplified
}

export function ReviewPage() {
  const categoriesQ = useCategories()
  const [round, setRound] = useState(0)
  const [filters, setFilters] = useState<Filters>({
    mode: 'FRENCH_TO_CHINESE',
    categoryId: '',
    hskLevel: '',
    training: false,
  })

  return (
    <>
      <h1>Révision</h1>
      <details>
        <summary>Filtres ({modeLabels[filters.mode]})</summary>
        <label>
          Mode
          <select
            value={filters.mode}
            onChange={(e) => setFilters({ ...filters, mode: e.target.value as ReviewMode })}
          >
            {Object.entries(modeLabels).map(([mode, label]) => (
              <option key={mode} value={mode}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Catégorie
          <select
            value={filters.categoryId}
            onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
          >
            <option value="">Toutes</option>
            {(categoriesQ.data ?? []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Niveau HSK
          <select
            value={filters.hskLevel}
            onChange={(e) => setFilters({ ...filters, hskLevel: e.target.value })}
          >
            <option value="">Tous</option>
            <option value="1">HSK 1</option>
            <option value="2">HSK 2</option>
            <option value="3">HSK 3</option>
          </select>
        </label>
      </details>
      <label>
        <input
          type="checkbox"
          checked={filters.training}
          onChange={(e) => setFilters({ ...filters, training: e.target.checked })}
        />{' '}
        Entraînement libre (toutes les cartes, même non dues)
      </label>
      <ReviewSession
        key={JSON.stringify([filters, round])}
        filters={filters}
        round={round}
        onRestart={() => setRound(round + 1)}
      />
    </>
  )
}

function ReviewSession({
  filters,
  round,
  onRestart,
}: {
  filters: Filters
  round: number
  onRestart: () => void
}) {
  const queryClient = useQueryClient()
  const { mode, categoryId, hskLevel, training } = filters
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [correct, setCorrect] = useState(0)

  // A refetch would reshuffle the cards in the middle of a session.
  const sessionQ = useQuery({
    queryKey: ['review-session', filters, round],
    queryFn: async () =>
      (
        await api.get<Word[]>('/review/session', {
          params: {
            mode,
            categoryId: categoryId || undefined,
            hskLevel: hskLevel || undefined,
            training,
          },
        })
      ).data,
    staleTime: Infinity,
    gcTime: 0,
  })

  const cards = sessionQ.data
  const card = cards?.[index]
  const chinese = card?.simplified

  const submitMut = useMutation({
    mutationFn: ({ wordId, rating }: { wordId: string; rating: ReviewRating }) =>
      api.post('/review/submit', { wordId, mode, rating }),
    onSuccess: (_data, { rating }) => {
      if (rating !== 'AGAIN') setCorrect((n) => n + 1)
      setRevealed(false)
      setIndex((i) => i + 1)
      for (const key of ['stats-dashboard', 'stats-overview', 'vocabulary', 'me']) {
        void queryClient.invalidateQueries({ queryKey: [key] })
      }
    },
  })

  useEffect(() => {
    if (chinese && (revealed || playsAudioFirst(mode))) speakChinese(chinese)
  }, [chinese, mode, revealed])

  if (!cards) return <QueryStatus query={sessionQ} />

  if (cards.length === 0) {
    return (
      <p>
        {training
          ? 'Aucun mot ne correspond à ces filtres.'
          : 'Aucune carte à réviser. Active l’entraînement libre ou reviens plus tard.'}
      </p>
    )
  }

  if (!card) {
    return (
      <>
        <h2>Session terminée</h2>
        <p>
          {correct} bonne(s) réponse(s) sur {cards.length}
        </p>
        <button type="button" onClick={onRestart}>
          Nouvelle session
        </button>
      </>
    )
  }

  return (
    <section aria-label="Carte">
      <p>
        Carte {index + 1} / {cards.length}
        {card.category ? ` · ${card.category.name}` : ''}
      </p>
      <h2>{question(mode, card)}</h2>
      {revealed || playsAudioFirst(mode) ? <PronunciationButton text={card.simplified} /> : null}
      {revealed ? (
        <>
          <p>
            {card.simplified} ({card.pinyinTone}) : {card.meaning}
          </p>
          {card.notes ? <p>{card.notes}</p> : null}
          {(Object.keys(ratingLabels) as ReviewRating[]).map((rating) => (
            <button
              key={rating}
              type="button"
              disabled={submitMut.isPending}
              onClick={() => submitMut.mutate({ wordId: card.id, rating })}
            >
              {ratingLabels[rating]}
            </button>
          ))}
          {submitMut.isError ? (
            <p role="alert">La réponse n’a pas été enregistrée. Réessaie.</p>
          ) : null}
        </>
      ) : (
        <p>
          <button type="button" onClick={() => setRevealed(true)}>
            Révéler la réponse
          </button>
        </p>
      )}
    </section>
  )
}
