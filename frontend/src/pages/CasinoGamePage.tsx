import { useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../services/api'

export function CasinoGamePage({ game }: { game: 'ROULETTE' | 'BLACKJACK' | 'PLINKO' | 'SLOTS' }) {
  const [betChips, setBetChips] = useState(10)
  const [selection, setSelection] = useState('')
  const [result, setResult] = useState<any>()
  const [error, setError] = useState('')

  const play = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      const { data } = await api.post('/casino/play', { game, betChips, selection })
      setResult(data)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Game failed')
    }
  }

  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <h2 className="mb-3 text-xl font-semibold">{game}</h2>
      <form className="space-y-2" onSubmit={play}>
        <input
          className="w-full rounded border p-2"
          type="number"
          min={1}
          value={betChips}
          onChange={(e) => setBetChips(Number(e.target.value))}
          placeholder="Bet chips"
        />
        {game === 'ROULETTE' && (
          <input
            className="w-full rounded border p-2"
            value={selection}
            onChange={(e) => setSelection(e.target.value)}
            placeholder="Selection: red or black"
          />
        )}
        <button className="rounded bg-slate-800 px-4 py-2 text-white" type="submit">
          Play
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {result && (
        <div className="mt-3 text-sm">
          <p>Dollars won: {result.dollarsWon}</p>
          <p>Chips balance: {result.chipsBalance}</p>
          <p>Dollars balance: {result.dollarsBalance}</p>
        </div>
      )}
    </div>
  )
}
