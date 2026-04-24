import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../services/api'

export function EditWordPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState<any>(null)
  useEffect(() => { api.get(`/vocabulary/${id}`).then((r) => setForm(r.data)) }, [id])
  if (!form) return <p>Loading...</p>

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    await api.patch(`/vocabulary/${id}`, form)
    navigate('/dictionary')
  }

  return (
    <form onSubmit={submit} className="rounded-xl bg-white p-4 shadow">
      {['simplified', 'pinyinTone', 'pinyinPlain', 'meaning', 'notes'].map((k) => (
        <input key={k} className="mb-2 w-full rounded border p-2" value={form[k] || ''} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
      ))}
      <div className="flex gap-2">
        <button className="rounded bg-slate-800 px-4 py-2 text-white" type="submit">Update</button>
        <button className="rounded bg-red-600 px-4 py-2 text-white" type="button" onClick={async () => { await api.delete(`/vocabulary/${id}`); navigate('/dictionary') }}>Delete</button>
      </div>
    </form>
  )
}
