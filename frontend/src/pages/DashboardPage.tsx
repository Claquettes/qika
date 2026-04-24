import { useEffect, useState } from 'react'
import { api } from '../services/api'

export function DashboardPage() {
  const [data, setData] = useState<any>(null)
  useEffect(() => {
    api.get('/stats/dashboard').then((res) => setData(res.data))
  }, [])

  if (!data) return <p>Loading...</p>
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Card title="Words Unlocked" value={data.totalWordsUnlocked} />
      <Card title="Words Due" value={data.wordsDueToday} />
      <Card title="Total Points" value={data.totalPoints} />
      <Card title="Casino Chips" value={data.chipsBalance} />
      <Card title="Casino Dollars" value={Number(data.dollarsBalance || 0).toFixed(2)} />
      <Card title="Current Streak" value={data.currentStreak} />
      <Card title="Best Streak" value={data.bestStreak} />
      <div className="rounded-xl bg-white p-4 shadow md:col-span-3">
        <p className="mb-2 text-sm text-slate-500">Accuracy by mode</p>
        <div className="grid gap-2 md:grid-cols-4">
          {(data.accuracyByMode || []).map((mode: any) => (
            <div key={mode.mode} className="rounded border p-2 text-sm">
              <p className="font-medium">{mode.mode}</p>
              <p>{mode.accuracy}% ({mode.correct}/{mode.total})</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Card({ title, value }: { title: string; value: string | number }) {
  return <div className="rounded-xl bg-white p-4 shadow"><p className="text-sm text-slate-500">{title}</p><p className="text-2xl font-semibold">{value}</p></div>
}
