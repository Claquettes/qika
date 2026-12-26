import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/controls'
import { QueryStatus } from '../components/QueryStatus'
import { useDashboard } from '../hooks/useAccount'
import { t } from '../i18n'
import { ratingLabels } from '../types/review'
import type { Word } from '../types/vocabulary'
import { formatNumber, levelOf, plural, successRate } from '../utils/format'

const SESSION_SIZE = 30
const SECONDS_PER_CARD = 12

const minutes = (cards: number) =>
  plural(Math.max(1, Math.round((cards * SECONDS_PER_CARD) / 60)), 'minute')

export function WelcomePage() {
  const dashboardQ = useDashboard()
  const d = dashboardQ.data

  if (!d) {
    return (
      <div className="page home">
        <h1 className="sr-only">{t('Accueil')}</h1>
        <QueryStatus query={dashboardQ} rows={7} />
      </div>
    )
  }

  if (d.totalWordsUnlocked === 0) {
    return (
      <div className="page centered">
        <h1 className="sr-only">{t('Accueil')}</h1>
        <EmptyState
          title={t('Ton dictionnaire est vide')}
          actions={
            <Link to="/words/new" className="button primary">
              {t('Ajouter mes premiers mots')}
            </Link>
          }
        >
          {t('Importe un niveau HSK entier, ou ajoute tes propres mots.')}
        </EmptyState>
      </div>
    )
  }

  const due = d.wordsDueToday
  const reviews = d.accuracyByMode.reduce((sum, m) => sum + m.total, 0)
  const correct = d.accuracyByMode.reduce((sum, m) => sum + m.correct, 0)
  const hardest = d.hardestWords.filter((w) => w.timesSeen > 0)

  return (
    <div className="page home">
      <header className="hero">
        <h1>{due > 0 ? t('{cards} à réviser', { cards: plural(due, 'carte') }) : t('Tout est à jour')}</h1>
        <p>
          {due === 0
            ? t('Reviens plus tard, ou entraîne-toi librement.')
            : due <= SESSION_SIZE
              ? t('Environ {time}.', { time: minutes(due) })
              : t('Par sessions de {n} cartes, environ {time}.', {
                  n: SESSION_SIZE,
                  time: minutes(SESSION_SIZE),
                })}
        </p>
        <div className="hero-actions">
          {due > 0 ? (
            <Link to="/review" className="button primary">
              {t('Commencer')}
            </Link>
          ) : null}
          <Link to="/review?training=1" className="button">
            {t('Entraînement libre')}
          </Link>
        </div>
      </header>

      <dl className="figures">
        <Figure label={t('Série')}>{plural(d.currentStreak, 'jour')}</Figure>
        <Figure label={t('Mots')}>{formatNumber(d.totalWordsUnlocked)}</Figure>
        <Figure label={t('Réussite')}>
          {reviews > 0 ? `${Math.round((correct / reviews) * 100)} %` : '–'}
        </Figure>
        <Figure label={t('Niveau')}>{levelOf(d.totalPoints).level}</Figure>
      </dl>

      <div className="columns">
        <section>
          <h2>{t('Dernières révisions')}</h2>
          {d.recentReviewActivity.length === 0 ? (
            <p className="muted">{t('Tes prochaines réponses apparaîtront ici.')}</p>
          ) : null}
          <ul className="lines">
            {d.recentReviewActivity.slice(0, 5).map((event) => (
              <WordLine key={event.id} word={event.word}>
                <i className={`dot ${event.rating.toLowerCase()}`} aria-hidden="true" />
                {t(ratingLabels[event.rating])}
              </WordLine>
            ))}
          </ul>
        </section>
        {hardest.length > 0 ? (
          <section>
            <h2>{t('À renforcer')}</h2>
            <ul className="lines">
              {hardest.map((word) => (
                <WordLine key={word.id} word={word}>
                  {successRate(word)}
                </WordLine>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  )
}

function Figure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function WordLine({ word, children }: { word: Word; children: ReactNode }) {
  return (
    <li>
      <Link to={`/words/${word.id}/edit`} className="line">
        <span className="zh" lang="zh-Hans">
          {word.simplified}
        </span>
        <span className="line-text">
          <b>{word.meaning}</b>
          <small>{word.pinyinTone}</small>
        </span>
        <span className="line-end">{children}</span>
      </Link>
    </li>
  )
}
