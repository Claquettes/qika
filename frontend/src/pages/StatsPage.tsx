import { useEffect, useState } from 'react'
import { api } from '../services/api'

export function StatsPage() {
  const [stats, setStats] = useState<any>()
  useEffect(() => { api.get('/stats/overview').then((r) => setStats(r.data)) }, [])
  if (!stats) return <p>Loading...</p>
  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <p>Daily points: {stats.dailyPoints}</p>
      <p>Reviewed cards today: {stats.reviewedCardsToday}</p>
      <p>Correct answers today: {stats.correctAnswersToday}</p>
      <p>Weekly reviews: {stats.weeklyReviewCount}</p>
      <p>Weekly accuracy: {stats.weeklyAccuracy}%</p>
      <p>Casino chips net: {stats.chipsNet}</p>
      <p>Casino dollars net: {stats.dollarsNet}</p>
    </div>
  )
}
