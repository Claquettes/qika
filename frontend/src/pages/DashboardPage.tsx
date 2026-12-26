import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { QueryStatus } from '../components/QueryStatus'
import { api } from '../services/api'
import { modeLabels, ratingLabels } from '../types/review'
import type { ReviewMode, ReviewRating } from '../types/review'
import type { Word } from '../types/vocabulary'

type Dashboard = {
  totalWordsUnlocked: number
  wordsDueToday: number
  totalPoints: number
  currentStreak: number
  bestStreak: number
  hardestWords: Word[]
  recentReviewActivity: { id: string; rating: ReviewRating; word: Word }[]
  accuracyByMode: { mode: ReviewMode; total: number; correct: number; accuracy: number }[]
}

export function DashboardPage() {
  const dashboardQ = useQuery({
    queryKey: ['stats-dashboard'],
    queryFn: async () => (await api.get<Dashboard>('/stats/dashboard')).data,
  })
  const d = dashboardQ.data

  return (
    <>
      <h1>Tableau de bord</h1>
      <QueryStatus query={dashboardQ} />
      {d ? (
        <>
          <ul>
            <li>À réviser : {d.wordsDueToday}</li>
            <li>Mots : {d.totalWordsUnlocked}</li>
            <li>Points : {d.totalPoints}</li>
            <li>
              Série : {d.currentStreak} j (record : {d.bestStreak} j)
            </li>
          </ul>
          <p>
            <Link to="/review">Réviser maintenant</Link>
          </p>

          <h2>Dernières révisions</h2>
          {d.recentReviewActivity.length === 0 ? <p>Aucune révision pour l’instant.</p> : null}
          <ul>
            {d.recentReviewActivity.map((event) => (
              <li key={event.id}>
                {event.word.simplified} ({event.word.pinyinTone}) : {event.word.meaning} —{' '}
                {ratingLabels[event.rating]}
              </li>
            ))}
          </ul>

          <h2>Mots difficiles</h2>
          {d.hardestWords.length === 0 ? <p>Aucun mot pour l’instant.</p> : null}
          <ul>
            {d.hardestWords.map((word) => (
              <li key={word.id}>
                <Link to={`/words/${word.id}/edit`}>{word.simplified}</Link> : {word.meaning}
              </li>
            ))}
          </ul>

          <h2>Précision par mode</h2>
          {d.accuracyByMode.length === 0 ? <p>Aucune donnée pour l’instant.</p> : null}
          <ul>
            {d.accuracyByMode.map((row) => (
              <li key={row.mode}>
                {modeLabels[row.mode]} : {row.accuracy} % ({row.correct}/{row.total})
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </>
  )
}
