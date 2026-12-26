import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { PronunciationButton } from '../components/PronunciationButton'
import { QueryStatus } from '../components/QueryStatus'
import { useCategories } from '../hooks/useCategories'
import { api } from '../services/api'
import { isDue } from '../types/vocabulary'
import type { Word } from '../types/vocabulary'

export function DictionaryPage() {
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [hskLevel, setHskLevel] = useState('')
  const [sort, setSort] = useState('newest')
  const [dueOnly, setDueOnly] = useState(false)

  const categoriesQ = useCategories()
  const wordsQ = useQuery({
    queryKey: ['vocabulary', { search, categoryId, hskLevel, sort }],
    queryFn: async () =>
      (
        await api.get<Word[]>('/vocabulary', {
          params: {
            search: search || undefined,
            categoryId: categoryId || undefined,
            hskLevel: hskLevel || undefined,
            sort,
            limit: 2000,
          },
        })
      ).data,
  })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSearch(searchInput.trim())
  }

  const words = (wordsQ.data ?? []).filter((w) => !dueOnly || isDue(w))

  return (
    <>
      <h1>Dictionnaire</h1>
      <p>
        <Link to="/words/new">Ajouter un mot</Link>
      </p>
      <form role="search" onSubmit={submit}>
        <label>
          Rechercher (chinois, pinyin ou français)
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </label>
        <button type="submit">Chercher</button>
      </form>
      <label>
        Catégorie
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">Toutes</option>
          {(categoriesQ.data ?? []).map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Niveau HSK
        <select value={hskLevel} onChange={(e) => setHskLevel(e.target.value)}>
          <option value="">Tous</option>
          <option value="1">HSK 1</option>
          <option value="2">HSK 2</option>
          <option value="3">HSK 3</option>
        </select>
      </label>
      <label>
        Tri
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Plus récents</option>
          <option value="oldest">Plus anciens</option>
          <option value="hardest">Plus difficiles</option>
          <option value="mostReviewed">Plus révisés</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={dueOnly}
          onChange={(e) => setDueOnly(e.target.checked)}
        />{' '}
        À réviser seulement
      </label>

      <QueryStatus query={wordsQ} />
      {wordsQ.data ? <p>{words.length} mot(s)</p> : null}
      <ul>
        {words.map((w) => (
          <li key={w.id}>
            <Link to={`/words/${w.id}/edit`}>{w.simplified}</Link> ({w.pinyinTone}) : {w.meaning}
            <br />
            {w.category?.name ?? 'Sans catégorie'} · vu {w.timesSeen} fois
            {w.timesSeen > 0
              ? ` · ${Math.round((w.timesCorrect / w.timesSeen) * 100)} % de réussite`
              : ''}{' '}
            <PronunciationButton text={w.simplified} />
          </li>
        ))}
      </ul>
    </>
  )
}
