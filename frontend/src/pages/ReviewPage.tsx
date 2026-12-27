import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { lazy, Suspense, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  EmptyState,
  HskFilter,
  Segmented,
  SelectRow,
  Slider,
  SwitchRow,
} from '../components/controls'
import { Dialog } from '../components/Dialog'
import { Icon } from '../components/Icon'
import { QueryStatus } from '../components/QueryStatus'
import { ReviewCard, ReviewScore } from '../components/ReviewCard'
import { Select } from '../components/Select'
import { useCategories } from '../hooks/useCategories'
import { t } from '../i18n'
import { MAX_LENGTH, MIN_LENGTH } from '../sentences/length'
import { api } from '../services/api'
import { updateSettings, useSettings } from '../store/settings'
import { modeLabels, ratingLabels } from '../types/review'
import type { ReviewMode, ReviewRating } from '../types/review'
import type { Word } from '../types/vocabulary'
import { categoryOptions, plural } from '../utils/format'

type Filters = { mode: ReviewMode; categoryId: string; hskLevel: string; training: boolean }

// The grammar bank is only loaded with the first sentence.
const SentenceSession = lazy(() =>
  import('../components/SentenceSession').then((m) => ({ default: m.SentenceSession })),
)

const ratings = Object.keys(ratingLabels) as ReviewRating[]

const CardSkeleton = () => (
  <div role="status" className="card-skeleton">
    <span className="sr-only">{t('Chargement…')}</span>
    <i aria-hidden="true" />
  </div>
)

export function ReviewPage() {
  const categoriesQ = useCategories()
  const [params] = useSearchParams()
  const [round, setRound] = useState(0)
  const [filtering, setFiltering] = useState(false)
  const [sentences, setSentences] = useState(false)
  const { sentenceLength } = useSettings()
  const [filters, setFilters] = useState<Filters>({
    mode: 'FRENCH_TO_CHINESE',
    categoryId: '',
    hskLevel: '',
    training: params.has('training'),
  })
  const active = (
    sentences ? [filters.hskLevel] : [filters.categoryId, filters.hskLevel, filters.training]
  ).filter(Boolean).length
  // Sentences are only translated into French.
  const modes = Object.entries(modeLabels).filter(
    ([mode]) => !sentences || mode !== 'CHINESE_TO_ENGLISH',
  )
  const mode =
    sentences && filters.mode === 'CHINESE_TO_ENGLISH' ? 'CHINESE_TO_FRENCH' : filters.mode

  return (
    <div className="page review">
      <h1 className="sr-only">{t('Révision')}</h1>
      <header className="review-bar">
        <Select
          className="mode-select"
          label={t('Sens de révision')}
          value={mode}
          options={modes.map(([value, label]) => ({ value, label: t(label) }))}
          onChange={(value) => setFilters({ ...filters, mode: value as ReviewMode })}
        />
        <button
          type="button"
          className="button ghost filter-button"
          aria-label={active ? t('Filtres ({n} actifs)', { n: active }) : t('Filtres')}
          data-active={active ? '' : undefined}
          onClick={() => setFiltering(true)}
        >
          <Icon name="filter" />
          <span>{t('Filtres')}</span>
        </button>
      </header>
      <div className="review-options">
        <Segmented
          label={t('Type de cartes')}
          value={sentences ? 'sentences' : 'words'}
          options={[
            { value: 'words', label: t('Mots') },
            { value: 'sentences', label: t('Phrases') },
          ]}
          onChange={(value) => setSentences(value === 'sentences')}
        />
        {sentences ? (
          <Slider
            label={t('Longueur')}
            min={MIN_LENGTH}
            max={MAX_LENGTH}
            value={sentenceLength}
            valueLabel={t('{n} caractères', { n: sentenceLength })}
            onChange={(value) => updateSettings({ sentenceLength: value })}
          />
        ) : null}
      </div>
      {sentences ? (
        <Suspense
          fallback={
            <div className="review-stage">
              <CardSkeleton />
            </div>
          }
        >
          <SentenceSession
            key={JSON.stringify([mode, filters.hskLevel, sentenceLength, round])}
            mode={mode}
            length={sentenceLength}
            level={filters.hskLevel ? Number(filters.hskLevel) : undefined}
            onRestart={() => setRound(round + 1)}
          />
        </Suspense>
      ) : (
        <ReviewSession
          key={JSON.stringify([filters, round])}
          filters={filters}
          round={round}
          onRestart={() => setRound(round + 1)}
          onTrain={() => setFilters({ ...filters, training: true })}
        />
      )}
      <Dialog open={filtering} title={t('Filtres')} onClose={() => setFiltering(false)}>
        <HskFilter
          value={filters.hskLevel}
          onChange={(hskLevel) => setFilters({ ...filters, hskLevel })}
        />
        {sentences ? (
          <p className="muted hint">
            {t(
              'Les phrases utilisent les mots HSK jusqu’à ce niveau. Elles ne changent pas tes révisions.',
            )}
          </p>
        ) : (
          <>
            <SelectRow
              label={t('Catégorie')}
              value={filters.categoryId}
              options={categoryOptions(categoriesQ.data)}
              onChange={(categoryId) => setFilters({ ...filters, categoryId })}
            />
            <SwitchRow
              label={t('Entraînement libre')}
              checked={filters.training}
              onChange={(training) => setFilters({ ...filters, training })}
            />
            <p className="muted hint">
              {t('L’entraînement libre propose aussi les cartes qui ne sont pas encore à réviser.')}
            </p>
          </>
        )}
        <div className="dialog-actions">
          <button type="button" className="button primary" onClick={() => setFiltering(false)}>
            {t('Terminé')}
          </button>
        </div>
      </Dialog>
    </div>
  )
}

type SessionProps = {
  filters: Filters
  round: number
  onRestart: () => void
  onTrain: () => void
}

function ReviewSession({ filters, round, onRestart, onTrain }: SessionProps) {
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

  const rate = (rating: ReviewRating) => {
    if (card && !submitMut.isPending) submitMut.mutate({ wordId: card.id, rating })
  }

  if (!cards) {
    return (
      <div className="review-stage">
        {sessionQ.isError ? (
          <QueryStatus query={sessionQ} />
        ) : (
          <CardSkeleton />
        )}
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className="review-stage">
        <EmptyState
          title={training ? t('Aucun mot ici') : t('Aucune carte à réviser')}
          actions={
            training ? (
              <Link to="/words/new" className="button primary">
                {t('Ajouter des mots')}
              </Link>
            ) : (
              <button type="button" className="button primary" onClick={onTrain}>
                {t('Entraînement libre')}
              </button>
            )
          }
        >
          {training
            ? t('Aucun mot ne correspond à ces filtres.')
            : t('Reviens plus tard, ou entraîne-toi sur tous tes mots.')}
        </EmptyState>
      </div>
    )
  }

  if (!card) {
    const missed = cards.length - correct
    return (
      <ReviewScore
        correct={correct}
        total={cards.length}
        actions={
          <>
            <button type="button" className="button primary" onClick={onRestart}>
              {t('Nouvelle session')}
            </button>
            <Link to="/welcome" className="button">
              {t('Retour à l’accueil')}
            </Link>
          </>
        }
      >
        {missed === 0
          ? t('Aucune erreur, bravo.')
          : missed === 1
            ? t('1 carte reviendra dans un quart d’heure.')
            : t('{cards} reviendront dans un quart d’heure.', { cards: plural(missed, 'carte') })}
      </ReviewScore>
    )
  }

  return (
    <ReviewCard
      card={card}
      upcoming={cards.slice(index + 1, index + 3)}
      mode={mode}
      index={index}
      total={cards.length}
      revealed={revealed}
      ratings={ratings}
      error={submitMut.isError ? 'La réponse n’a pas été enregistrée. Réessaie.' : undefined}
      onReveal={() => setRevealed(true)}
      onRate={rate}
    />
  )
}
