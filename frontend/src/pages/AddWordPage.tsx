import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'

export function AddWordPage() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState<any[]>([])
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<any[]>([])
  const [form, setForm] = useState<any>({})
  useEffect(() => { api.get('/categories').then((r) => setCategories(r.data)) }, [])

  const suggest = async () => {
    const { data } = await api.get('/chinese-dictionary/suggest', { params: { query } })
    setSuggestions(data)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    await api.post('/vocabulary', { ...form, categoryId: form.categoryId || categories[0]?.id })
    navigate('/dictionary')
  }

  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <div className="mb-4 flex gap-2">
        <input
          className="rounded border p-2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type French, Chinese, or plain pinyin (ex: professeur, 老师, laoshi)"
        />
        <button className="rounded bg-slate-800 px-3 text-white" onClick={suggest}>Suggest</button>
      </div>
      <div className="mb-4 space-y-1">
        {suggestions.map((s) => (
          <button key={s.simplified} className="block rounded border px-2 py-1 text-left" onClick={() => setForm({ ...form, simplified: s.simplified, pinyinTone: s.pinyinTone, pinyinPlain: s.pinyinPlain, meaning: s.meaning })}>
            {s.simplified} - {s.pinyinTone} - {s.meaning}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="grid gap-2">
        {['simplified', 'pinyinPlain', 'pinyinTone', 'meaning', 'notes'].map((k) => (
          <input key={k} className="rounded border p-2" value={form[k] || ''} placeholder={k} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
        ))}
        <select className="rounded border p-2" value={form.categoryId || ''} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
          <option value="">Select category</option>
          {categories.map((cat) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
        </select>
        <button className="rounded bg-emerald-600 py-2 text-white" type="submit">Save word</button>
      </form>
    </div>
  )
}
