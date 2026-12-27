import { useEffect, useEffectEvent } from 'react'
import type { ReactNode } from 'react'
import { t } from '../i18n'
import type { Text } from '../i18n'
import { cancelSpeech, prepareSpeech, speakChinese } from '../services/speech'
import { useSettings } from '../store/settings'
import type { ReviewMode, ReviewRating } from '../types/review'
import { ratingLabels } from '../types/review'
import { PronunciationButton } from './PronunciationButton'

export type CardContent = {
  id: string
  simplified: string
  pinyinTone: string
  meaning: string
  notes?: string | null
  /** A sentence: its Chinese words, so that a line never breaks inside one. */
  words?: string[]
}

type Props = {
  card: CardContent
  /** The next cards: their sound is prepared while this one is on screen. */
  upcoming: CardContent[]
  mode: ReviewMode
  index: number
  total: number
  revealed: boolean
  ratings: ReviewRating[]
  error?: Text
  onReveal: () => void
  onRate: (rating: ReviewRating) => void
}

const asksInChinese = (mode: ReviewMode) =>
  mode === 'CHINESE_TO_FRENCH' || mode === 'CHINESE_TO_ENGLISH'

function Chinese({ card }: { card: CardContent }) {
  if (!card.words) return card.simplified
  return card.words.map((word, i) => (
    <span key={i}>
      {i > 0 && !/^[，。？]$/.test(word) ? <wbr /> : null}
      {word}
    </span>
  ))
}

export function ReviewCard({
  card,
  upcoming,
  mode,
  index,
  total,
  revealed,
  ratings,
  error,
  onReveal,
  onRate,
}: Props) {
  const { playAnswer } = useSettings()
  const inChinese = asksInChinese(mode)
  const playsFirst = inChinese || mode === 'AUDIO_TO_MEANING'
  const chinese = card.simplified
  const kind = card.words ? ' sentence' : ''

  const prepareNext = useEffectEvent(() => {
    for (const { simplified } of upcoming) prepareSpeech(simplified)
  })

  // A Chinese question is read aloud at once, a Chinese answer when it is revealed.
  useEffect(() => {
    if (playsFirst) speakChinese(chinese)
    // Ready before the tap: iPhones only start a sound inside it.
    else prepareSpeech(chinese)
    prepareNext()
    return cancelSpeech
  }, [chinese, playsFirst])

  const reveal = () => {
    if (!playsFirst && playAnswer) speakChinese(chinese)
    onReveal()
  }

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
    if (document.querySelector('dialog[open], [role=combobox][aria-expanded=true]')) return
    const target = e.target instanceof Element ? e.target : null
    if (target?.closest('input, select, textarea')) return
    if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
      // A focused button or link already reacts to these keys.
      if (target?.closest('button, a')) return
      e.preventDefault()
      reveal()
    }
    const rating = ratings[Number(e.key) - 1]
    if (revealed && rating) onRate(rating)
  })
  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e)
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])

  const question = {
    FRENCH_TO_CHINESE: card.meaning,
    PINYIN_TO_CHINESE: card.pinyinTone,
    AUDIO_TO_MEANING: card.words ? t('Écoute la phrase') : t('Écoute le mot'),
    CHINESE_TO_FRENCH: <Chinese card={card} />,
    CHINESE_TO_ENGLISH: <Chinese card={card} />,
  }[mode]

  return (
    <section className="review-stage" aria-label={t('Carte')}>
      <p className="review-count" aria-label={t('Carte {n} sur {total}', { n: index + 1, total })}>
        {index + 1} / {total}
      </p>
      <div className="progress" aria-hidden="true">
        <i style={{ '--value': (index + (revealed ? 0.5 : 0)) / total }} />
      </div>
      <div key={card.id} className={`card${kind}`}>
        <h2
          className={inChinese ? 'question zh' : 'question'}
          lang={inChinese ? 'zh-Hans' : undefined}
          style={inChinese ? { '--length': card.simplified.length } : undefined}
        >
          {question}
        </h2>
        <div className="answer" aria-live="polite">
          {revealed && !inChinese ? (
            <p
              className="answer-zh zh"
              lang="zh-Hans"
              style={{ '--length': card.simplified.length }}
            >
              <Chinese card={card} />
            </p>
          ) : null}
          {revealed || playsFirst ? (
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
        {error ? (
          <p role="alert" className="error">
            {t(error)}
          </p>
        ) : null}
        {revealed ? (
          <div className="ratings" style={{ '--count': ratings.length }}>
            {ratings.map((rating, i) => (
              <button
                key={rating}
                type="button"
                className="button"
                aria-keyshortcuts={String(i + 1)}
                onClick={() => onRate(rating)}
              >
                <i className={`dot ${rating.toLowerCase()}`} aria-hidden="true" />
                {t(ratingLabels[rating])}
                <kbd aria-hidden="true">{i + 1}</kbd>
              </button>
            ))}
          </div>
        ) : (
          <button type="button" className="button primary" onClick={reveal}>
            {t('Révéler la réponse')}
            <kbd aria-hidden="true">{t('Espace')}</kbd>
          </button>
        )}
      </div>
    </section>
  )
}

export function ReviewScore({
  correct,
  total,
  children,
  actions,
}: {
  correct: number
  total: number
  children: ReactNode
  actions: ReactNode
}) {
  return (
    <div className="review-stage">
      <div className="score">
        <p aria-label={t('{n} sur {total}', { n: correct, total })}>
          {correct}
          <span>/{total}</span>
        </p>
        <h2>{t('Session terminée')}</h2>
        <p className="muted">{children}</p>
      </div>
      <div className="review-actions stacked">{actions}</div>
    </div>
  )
}
