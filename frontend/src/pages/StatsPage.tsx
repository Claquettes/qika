import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { QueryStatus } from '../components/QueryStatus'
import { api } from '../services/api'

type Overview = {
  dailyPoints: number
  reviewedCardsToday: number
  correctAnswersToday: number
  reviewCount: number
  correctCount: number
  accuracy: number
  dailyTimeline: { date: string; reviewedCount: number; correctCount: number; points: number }[]
}

export function StatsPage() {
  const [range, setRange] = useState('30d')
  const overviewQ = useQuery({
    queryKey: ['stats-overview', range],
    queryFn: async () =>
      (await api.get<Overview>('/stats/overview', { params: { range } })).data,
  })
  const s = overviewQ.data

  return (
    <>
      <h1>Statistiques</h1>
      <label>
        Période
        <select value={range} onChange={(e) => setRange(e.target.value)}>
          <option value="7d">7 jours</option>
          <option value="30d">30 jours</option>
          <option value="90d">90 jours</option>
          <option value="all">Depuis le début</option>
        </select>
      </label>
      <QueryStatus query={overviewQ} />
      {s ? (
        <>
          <h2>Sur la période</h2>
          <ul>
            <li>Révisions : {s.reviewCount}</li>
            <li>Bonnes réponses : {s.correctCount}</li>
            <li>Précision : {s.accuracy} %</li>
          </ul>
          <h2>Aujourd’hui</h2>
          <ul>
            <li>Points : {s.dailyPoints}</li>
            <li>Cartes révisées : {s.reviewedCardsToday}</li>
            <li>Bonnes réponses : {s.correctAnswersToday}</li>
          </ul>
          <h2>7 derniers jours</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Jour</th>
                <th scope="col">Révisions</th>
                <th scope="col">Justes</th>
                <th scope="col">Points</th>
              </tr>
            </thead>
            <tbody>
              {s.dailyTimeline.map((day) => (
                <tr key={day.date}>
                  <td>{day.date}</td>
                  <td>{day.reviewedCount}</td>
                  <td>{day.correctCount}</td>
                  <td>{day.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}
    </>
  )
}
