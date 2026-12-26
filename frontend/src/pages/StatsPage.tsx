import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Segmented } from '../components/controls'
import { QueryStatus } from '../components/QueryStatus'
import { useDashboard } from '../hooks/useAccount'
import { useIsMobile } from '../hooks/useIsMobile'
import { locale, t } from '../i18n'
import { api } from '../services/api'
import { modeLabels } from '../types/review'
import { formatNumber, plural } from '../utils/format'

type Day = { date: string; reviewedCount: number; correctCount: number; points: number }
type Overview = {
  dailyPoints: number
  reviewedCardsToday: number
  correctAnswersToday: number
  reviewCount: number
  correctCount: number
  accuracy: number
  dailyTimeline: Day[]
}

const ranges = () => [
  { value: '7d', label: t('7 j') },
  { value: '30d', label: t('30 j') },
  { value: '90d', label: t('90 j') },
  { value: 'all', label: t('Tout') },
]

export function StatsPage() {
  const isMobile = useIsMobile()
  const [range, setRange] = useState('30d')
  const modes = useDashboard().data?.accuracyByMode ?? []
  const overviewQ = useQuery({
    queryKey: ['stats-overview', range],
    queryFn: async () => (await api.get<Overview>('/stats/overview', { params: { range } })).data,
    placeholderData: keepPreviousData,
  })
  const s = overviewQ.data

  return (
    <div className="page stats">
      <header className="toolbar">
        <h1>{isMobile ? t('Stats') : t('Statistiques')}</h1>
        <span className="spacer" />
        <Segmented label={t('Période')} value={range} options={ranges()} onChange={setRange} />
      </header>
      <QueryStatus query={overviewQ} rows={6} />
      {s ? (
        <>
          <dl className="figures">
            <div>
              <dt>{t('Révisions')}</dt>
              <dd>{formatNumber(s.reviewCount)}</dd>
            </div>
            <div>
              <dt>{t('Réussite')}</dt>
              <dd>{s.reviewCount > 0 ? `${s.accuracy} %` : '–'}</dd>
            </div>
            <div>
              <dt>{t('Aujourd’hui')}</dt>
              <dd>{formatNumber(s.reviewedCardsToday)}</dd>
            </div>
            <div>
              <dt>{t('Points du jour')}</dt>
              <dd>{formatNumber(s.dailyPoints)}</dd>
            </div>
          </dl>
          <div className="columns">
            <section>
              <h2>{t('Cartes révisées, 7 derniers jours')}</h2>
              <WeekChart days={s.dailyTimeline} />
            </section>
            <section>
              <h2>{t('Réussite par mode, depuis le début')}</h2>
              {modes.length === 0 ? (
                <p className="muted">{t('Termine une session pour voir tes points forts.')}</p>
              ) : null}
              <ul className="modes">
                {[...modes]
                  .sort((a, b) => b.accuracy - a.accuracy)
                  .map((m) => (
                    <li key={m.mode}>
                      <span>{t(modeLabels[m.mode])}</span>
                      <div className="meter">
                        <i style={{ '--value': m.accuracy / 100 }} />
                      </div>
                      <b>{m.accuracy} %</b>
                    </li>
                  ))}
              </ul>
            </section>
          </div>
        </>
      ) : null}
    </div>
  )
}

function WeekChart({ days }: { days: Day[] }) {
  const max = Math.max(1, ...days.map((d) => d.reviewedCount))
  const peak = days.findIndex((d) => d.reviewedCount === max)
  return (
    <ul className="week">
      {days.map((day, i) => {
        const date = new Date(`${day.date}T00:00:00`)
        const today = i === days.length - 1
        const detail = `${plural(day.reviewedCount, 'carte')}, ${plural(day.correctCount, 'juste')}, ${plural(day.points, 'point')}`
        return (
          <li key={day.date}>
            <button
              type="button"
              aria-label={`${date.toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' })} : ${detail}`}
            >
              <span className="bar" data-today={today ? '' : undefined}>
                {day.reviewedCount > 0 && (today || i === peak) ? <b>{day.reviewedCount}</b> : null}
                <i style={{ '--value': day.reviewedCount / max, '--order': i }} />
              </span>
              <small>{date.toLocaleDateString(locale(), { weekday: 'short' }).replace('.', '')}</small>
              <span className="tooltip" aria-hidden="true">
                {detail}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
