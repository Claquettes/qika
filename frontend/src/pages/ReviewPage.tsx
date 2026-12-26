import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useEffectEvent, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { EmptyState, HskFilter, SelectRow, SwitchRow } from '../components/controls'
import { Dialog } from '../components/Dialog'
import { Icon } from '../components/Icon'
import { PronunciationButton } from '../components/PronunciationButton'
import { QueryStatus } from '../components/QueryStatus'
import { Select } from '../components/Select'
import { useCategories } from '../hooks/useCategories'
import { t } from '../i18n'
import { api } from '../services/api'
import { speakChinese } from '../services/speech'
import { modeLabels, ratingLabels } from '../types/review'
import type { ReviewMode, ReviewRating } from '../types/review'
import type { Word } from '../types/vocabulary'
import { categoryOptions, plural } from '../utils/format'

type Filters = { mode: ReviewMode; categoryId: string; hskLevel: string; training: boolean }

const playsAudioFirst = (mode: ReviewMode) =>
  mode === 'CHINESE_TO_FRENCH' || mode === 'CHINESE_TO_ENGLISH' || mode === 'AUDIO_TO_MEANING'

const ratings = Object.keys(ratingLabels) as ReviewRating[]

function question(mode: ReviewMode, word: Word) {
  if (mode === 'FRENCH_TO_CHINESE') return word.meaning
  if (mode === 'PINYIN_TO_CHINESE') return word.pinyinTone
  if (mode === 'AUDIO_TO_MEANING') return t('Écoute le mot')
  return word.simplified
}

export function ReviewPage() {
  const categoriesQ = useCategories()
  const [params] = useSearchParams()
  const [round, setRound] = useState(0)
  const [filtering, setFiltering] = useState(false)
  const [filters, setFilters] = useState<Filters>({
    mode: 'FRENCH_TO_CHINESE',
    categoryId: '',
    hskLevel: '',
    training: params.has('training'),
  })
  const active = [filters.categoryId, filters.hskLevel, filters.training].filter(Boolean).length

  return (
    <div className="page review">
      <h1 className="sr-only">{t('Révision')}</h1>
      <header className="review-bar">
        <Select
          className="mode-select"
          label={t('Sens de révision')}
          value={filters.mode}
          options={Object.entries(modeLabels).map(([mode, label]) => ({
            value: mode,
            label: t(label),
          }))}
          onChange={(mode) => setFilters({ ...filters, mode: mode as ReviewMode })}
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
      <ReviewSession
        key={JSON.stringify([filters, round])}
        filters={filters}
        round={round}
        onRestart={() => setRound(round + 1)}
        onTrain={() => setFilters({ ...filters, training: true })}
      />
      <Dialog open={filtering} title={t('Filtres')} onClose={() => setFiltering(false)}>
        <HskFilter
          value={filters.hskLevel}
          onChange={(hskLevel) => setFilters({ ...filters, hskLevel })}
        />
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

  const rate = (rating: ReviewRating) => {
    if (card && !submitMut.isPending) submitMut.mutate({ wordId: card.id, rating })
  }

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (!card || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
    if (document.querySelector('dialog[open], [role=combobox][aria-expanded=true]')) return
    const target = e.target instanceof Element ? e.target : null
    if (target?.closest('input, select, textarea')) return
    if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
      // A focused button or link already reacts to these keys.
      if (target?.closest('button, a')) return
      e.preventDefault()
      setRevealed(true)
    }
    const rating = ratings[Number(e.key) - 1]
    if (revealed && rating) rate(rating)
  })
  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e)
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])

  if (!cards) {
    return (
      <div className="review-stage">
        {sessionQ.isError ? (
          <QueryStatus query={sessionQ} />
        ) : (
          <div role="status" className="card-skeleton">
            <span className="sr-only">{t('Chargement…')}</span>
            <i aria-hidden="true" />
          </div>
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
      <div className="review-stage">
        <div className="score">
          <p aria-label={t('{n} sur {total}', { n: correct, total: cards.length })}>
            {correct}
            <span>/{cards.length}</span>
          </p>
          <h2>{t('Session terminée')}</h2>
          <p className="muted">
            {missed === 0
              ? t('Aucune erreur, bravo.')
              : missed === 1
                ? t('1 carte reviendra dans un quart d’heure.')
                : t('{cards} reviendront dans un quart d’heure.', {
                    cards: plural(missed, 'carte'),
                  })}
          </p>
        </div>
        <div className="review-actions stacked">
          <button type="button" className="button primary" onClick={onRestart}>
            {t('Nouvelle session')}
          </button>
          <Link to="/welcome" className="button">
            {t('Retour à l’accueil')}
          </Link>
        </div>
      </div>
    )
  }

  const asksInChinese = mode === 'CHINESE_TO_FRENCH' || mode === 'CHINESE_TO_ENGLISH'
  const canListen = revealed || playsAudioFirst(mode)

  return (
    <section className="review-stage" aria-label={t('Carte')}>
      <p className="review-count" aria-label={t('Carte {n} sur {total}', { n: index + 1, total: cards.length })}>
        {index + 1} / {cards.length}
      </p>
      <div className="progress" aria-hidden="true">
        <i style={{ '--value': (index + (revealed ? 0.5 : 0)) / cards.length }} />
      </div>
      <div key={card.id} className="card">
        <h2
          className={asksInChinese ? 'question zh' : 'question'}
          lang={asksInChinese ? 'zh-Hans' : undefined}
          style={asksInChinese ? { '--length': card.simplified.length } : undefined}
        >
          {question(mode, card)}
        </h2>
        <div className="answer" aria-live="polite">
          {revealed && !asksInChinese ? (
            <p
              className="answer-zh zh"
              lang="zh-Hans"
              style={{ '--length': card.simplified.length }}
            >
              {card.simplified}
            </p>
          ) : null}
          {canListen ? (
            <div className="reading">
              {revealed && mode !== 'PINYIN_TO_CHINESE' ? <span>{card.pinyinTone}</span> : null}
              <PronunciationButton text={card.simplified} size={20} />
            </div>
          ) : null}
          {revealed && mode !== 'FRENCH_TO_CHINESE' ? (
            <p className="answer-meaning">{card.meaning}</p>
          ) : null}
          {revealed && card.notes ? <p className="muted">{card.notes}</p> : null}
        </div>
      </div>
      <div className="review-actions">
        {submitMut.isError ? (
          <p role="alert" className="error">
            {t('La réponse n’a pas été enregistrée. Réessaie.')}
          </p>
        ) : null}
        {revealed ? (
          <div className="ratings">
            {ratings.map((rating, i) => (
              <button
                key={rating}
                type="button"
                className="button"
                aria-keyshortcuts={String(i + 1)}
                onClick={() => rate(rating)}
              >
                <i className={`dot ${rating.toLowerCase()}`} aria-hidden="true" />
                {t(ratingLabels[rating])}
                <kbd aria-hidden="true">{i + 1}</kbd>
              </button>
            ))}
          </div>
        ) : (
          <button type="button" className="button primary" onClick={() => setRevealed(true)}>
            {t('Révéler la réponse')}
            <kbd aria-hidden="true">{t('Espace')}</kbd>
          </button>
        )}
      </div>
    </section>
  )
}
