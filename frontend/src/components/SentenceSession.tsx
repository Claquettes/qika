import { useState } from 'react'
import { Link } from 'react-router-dom'
import { t } from '../i18n'
import { generateSentences } from '../sentences/generate'
import type { ReviewMode, ReviewRating } from '../types/review'
import { ReviewCard, ReviewScore } from './ReviewCard'

type Props = { mode: ReviewMode; length: number; level?: number; onRestart: () => void }

const ratings: ReviewRating[] = ['AGAIN', 'GOOD']

/** Practice on generated sentences. Nothing is saved: a missed sentence comes back at the end. */
export function SentenceSession({ mode, length, level, onRestart }: Props) {
  const [sentences] = useState(() => generateSentences({ length, level }))
  const [queue, setQueue] = useState(sentences)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [correct, setCorrect] = useState(0)
  const card = queue[index]

  if (!card) {
    return (
      <ReviewScore
        correct={correct}
        total={sentences.length}
        actions={
          <>
            <button type="button" className="button primary" onClick={onRestart}>
              {t('Nouvelles phrases')}
            </button>
            <Link to="/welcome" className="button">
              {t('Retour à l’accueil')}
            </Link>
          </>
        }
      >
        {correct === sentences.length
          ? t('Aucune erreur, bravo.')
          : t('Les phrases ratées sont revenues jusqu’à ce que tu les saches.')}
      </ReviewScore>
    )
  }

  return (
    <ReviewCard
      card={card}
      upcoming={queue.slice(index + 1, index + 3)}
      mode={mode}
      index={index}
      total={queue.length}
      revealed={revealed}
      ratings={ratings}
      onReveal={() => setRevealed(true)}
      onRate={(rating) => {
        if (rating === 'AGAIN') setQueue([...queue, card])
        else if (index < sentences.length) setCorrect(correct + 1)
        setRevealed(false)
        setIndex(index + 1)
      }}
    />
  )
}
