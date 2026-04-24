import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../services/api'

export function CategoriesPage() {
  const [items, setItems] = useState<any[]>([])
  const [name, setName] = useState('')
  const load = () => api.get('/categories').then((r) => setItems(r.data))
  useEffect(() => { load() }, [])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    await api.post('/categories', { name })
    setName('')
    load()
  }

  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <form onSubmit={submit} className="mb-3 flex gap-2">
        <input className="rounded border p-2" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="rounded bg-slate-800 px-3 text-white">Add</button>
      </form>
      {items.map((cat) => <div key={cat.id} className="mb-1 flex justify-between rounded border p-2"><span>{cat.name}</span><button className="text-red-600" onClick={async () => { await api.delete(`/categories/${cat.id}`); load() }}>Delete</button></div>)}
    </div>
  )
}
