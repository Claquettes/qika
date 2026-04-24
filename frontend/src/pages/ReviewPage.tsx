import { useEffect, useState } from 'react'
import type { ReviewMode, ReviewRating } from '../types/review'
import { PronunciationButton } from '../components/PronunciationButton'
import { api } from '../services/api'

export function ReviewPage() {
  const [mode, setMode] = useState<ReviewMode>('CHINESE_TO_ENGLISH')
  const [cards, setCards] = useState<any[]>([])
  const [index, setIndex] = useState(0)
  const [reveal, setReveal] = useState(false)
  const current = cards[index]
  const load = () => api.get('/review/session', { params: { mode } }).then((r) => { setCards(r.data); setIndex(0); setReveal(false) })
  useEffect(() => { load() }, [mode])
  if (!current) return <div className="rounded-xl bg-white p-4 shadow"><p>No due cards.</p></div>

  const front = mode === 'ENGLISH_TO_CHINESE' ? current.meaning : mode === 'PINYIN_TO_CHINESE' ? current.pinyinTone : current.simplified
  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <select className="mb-3 rounded border p-2" value={mode} onChange={(e) => setMode(e.target.value as ReviewMode)}>
        <option value="CHINESE_TO_ENGLISH">Chinese → English</option>
        <option value="ENGLISH_TO_CHINESE">English → Chinese</option>
        <option value="AUDIO_TO_MEANING">Audio → Meaning</option>
        <option value="PINYIN_TO_CHINESE">Pinyin → Chinese</option>
      </select>
      <p className="text-2xl font-semibold">{front}</p>
      {mode === 'AUDIO_TO_MEANING' && <PronunciationButton text={current.simplified} />}
      {!reveal ? <button className="mt-3 rounded bg-slate-800 px-3 py-1 text-white" onClick={() => setReveal(true)}>Reveal</button> : (
        <div className="mt-3">
          <p>{current.simplified} - {current.pinyinTone} - {current.meaning}</p>
          {(['AGAIN', 'HARD', 'GOOD', 'EASY'] as ReviewRating[]).map((rating) => (
            <button key={rating} className="mr-2 mt-2 rounded bg-slate-200 px-2 py-1 text-xs" onClick={async () => { await api.post('/review/submit', { wordId: current.id, mode, rating }); setReveal(false); setIndex((i) => i + 1) }}>{rating}</button>
          ))}
        </div>
      )}
    </div>
  )
}
