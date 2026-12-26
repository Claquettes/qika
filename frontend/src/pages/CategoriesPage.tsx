import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { QueryStatus } from '../components/QueryStatus'
import { useCategories } from '../hooks/useCategories'
import { api } from '../services/api'
import { isDue } from '../types/vocabulary'
import type { Category, Word } from '../types/vocabulary'

export function CategoriesPage() {
  const queryClient = useQueryClient()
  const [name, setName] = useState('')
  const categoriesQ = useCategories()
  const wordsQ = useQuery({
    queryKey: ['vocabulary', 'all'],
    queryFn: async () =>
      (await api.get<Word[]>('/vocabulary', { params: { limit: 2000 } })).data,
  })

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: ['categories'] })
    void queryClient.invalidateQueries({ queryKey: ['vocabulary'] })
  }

  const createMut = useMutation({
    mutationFn: () => api.post('/categories', { name: name.trim() }),
    onSuccess: () => {
      setName('')
      refresh()
    },
  })
  const renameMut = useMutation({
    mutationFn: (category: Category) =>
      api.patch(`/categories/${category.id}`, { name: category.name }),
    onSuccess: refresh,
  })
  const removeMut = useMutation({
    mutationFn: (id: string) => api.delete(`/categories/${id}`),
    onSuccess: refresh,
  })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (name.trim()) createMut.mutate()
  }

  const rename = (category: Category) => {
    const next = window.prompt('Nouveau nom de la catégorie', category.name)?.trim()
    if (next && next !== category.name) renameMut.mutate({ ...category, name: next })
  }

  const removeError =
    axios.isAxiosError(removeMut.error) && removeMut.error.response?.status === 400
      ? 'Cette catégorie contient encore des mots : déplace-les ou supprime-les d’abord.'
      : 'La catégorie n’a pas pu être supprimée.'

  return (
    <>
      <h1>Catégories</h1>
      <form onSubmit={submit}>
        <label>
          Nom de la catégorie
          <input required value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <button type="submit" disabled={createMut.isPending}>
          Ajouter
        </button>
      </form>
      {createMut.isError ? (
        <p role="alert">La catégorie n’a pas pu être créée. Ce nom existe peut-être déjà.</p>
      ) : null}
      {renameMut.isError ? (
        <p role="alert">La catégorie n’a pas pu être renommée. Ce nom existe peut-être déjà.</p>
      ) : null}
      {removeMut.isError ? <p role="alert">{removeError}</p> : null}

      <QueryStatus query={categoriesQ} />
      {categoriesQ.data?.length === 0 ? <p>Aucune catégorie.</p> : null}
      <ul>
        {(categoriesQ.data ?? []).map((c) => {
          const words = wordsQ.data?.filter((w) => w.categoryId === c.id)
          const due = words?.filter(isDue)
          return (
            <li key={c.id}>
              {c.name}
              {words && due ? ` : ${words.length} mot(s), ${due.length} à réviser` : ''}{' '}
              <button type="button" aria-label={`Renommer ${c.name}`} onClick={() => rename(c)}>
                Renommer
              </button>{' '}
              <button
                type="button"
                aria-label={`Supprimer ${c.name}`}
                disabled={removeMut.isPending}
                onClick={() => {
                  if (window.confirm(`Supprimer la catégorie « ${c.name} » ?`)) {
                    removeMut.mutate(c.id)
                  }
                }}
              >
                Supprimer
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}
