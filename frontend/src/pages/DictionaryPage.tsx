import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PronunciationButton } from '../components/PronunciationButton'
import { api } from '../services/api'

export function DictionaryPage() {
  const [words, setWords] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const load = () => api.get('/vocabulary', { params: { search } }).then((r) => setWords(r.data))
  useEffect(() => { load() }, [])
  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <div className="mb-3 flex gap-2">
        <input className="rounded border p-2" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="rounded bg-slate-800 px-3 text-white" onClick={load}>Search</button>
      </div>
      <div className="space-y-2">
        {words.map((word) => (
          <div key={word.id} className="flex items-center justify-between rounded border p-2">
            <div>
              <p className="font-semibold">{word.simplified} ({word.pinyinTone})</p>
              <p className="text-sm text-slate-500">{word.meaning}</p>
            </div>
            <div className="flex gap-2">
              <PronunciationButton text={word.simplified} />
              <Link to={`/words/${word.id}/edit`} className="rounded bg-amber-100 px-2 py-1 text-xs">Edit</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
