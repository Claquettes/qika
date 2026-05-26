import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  YLButton,
  YLFrame,
  YLSeal,
  YLTopbar,
  YLPinyin,
  inferToneFromPinyin,
  YlIcons,
} from '../components/ui'
import { api } from '../services/api'

type Category = { id: string; name: string }

type HskLevel = 1 | 2 | 3

type Suggestion = {
  simplified: string
  pinyinTone: string
  pinyinPlain: string
  meaning: string
  partOfSpeech?: string | null
  theme?: string | null
  hskLevel?: HskLevel | null
}

function Field({
  label,
  zh,
  value,
  onChange,
  big,
  accent,
}: {
  label: string
  zh: string
  value: string
  onChange: (v: string) => void
  big?: boolean
  accent: string
}) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <div className="yl-caps" style={{ color: '#8a7953' }}>
          {label}
        </div>
        <div className="yl-zh" style={{ color: '#5c4e33', fontSize: 11 }}>
          {zh}
        </div>
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: big ? '14px 14px' : '10px 12px',
          background: 'rgba(11,7,6,0.8)',
          border: `1px solid ${accent}55`,
          color: accent,
          fontSize: big ? 28 : 14,
          fontFamily: big ? "'Noto Serif SC', serif" : 'inherit',
          borderRadius: 2,
          outline: 'none',
        }}
      />
    </div>
  )
}

export function AddWordPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [query, setQuery] = useState('')
  const [hskFilter, setHskFilter] = useState<HskLevel | null>(null)
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [form, setForm] = useState<{
    simplified: string
    pinyinPlain: string
    pinyinTone: string
    meaning: string
    notes: string
    categoryId: string
    partOfSpeech: string | null
    hskLevel: HskLevel | null
  }>({
    simplified: '',
    pinyinPlain: '',
    pinyinTone: '',
    meaning: '',
    notes: '',
    categoryId: '',
    partOfSpeech: null,
    hskLevel: null,
  })

  const categoriesQ = useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await api.get<Category[]>('/categories')).data,
  })

  const createMut = useMutation({
    mutationFn: async () => {
      const catId = form.categoryId || categoriesQ.data?.[0]?.id
      await api.post('/vocabulary', {
        simplified: form.simplified,
        pinyinPlain: form.pinyinPlain,
        pinyinTone: form.pinyinTone,
        meaning: form.meaning,
        notes: form.notes,
        categoryId: catId,
        partOfSpeech: form.partOfSpeech ?? undefined,
        hskLevel: form.hskLevel ?? undefined,
      })
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['vocabulary'] })
      navigate('/dictionary')
    },
  })

  const importHskMut = useMutation({
    mutationFn: async (hskLevel: HskLevel) => {
      const { data } = await api.post<{ imported: number; skipped: number; total: number; hskLevel: HskLevel }>(
        '/vocabulary/import-hsk',
        { hskLevel },
      )
      return data
    },
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: ['vocabulary'] })
      window.alert(
        `HSK ${data.hskLevel} importé · ${data.imported} ajoutés, ${data.skipped} déjà présents (${data.total} au total).`,
      )
    },
    onError: () => {
      window.alert("Échec de l'import HSK. Réessaie plus tard.")
    },
  })

  const suggest = async () => {
    const { data } = await api.get<Suggestion[]>('/chinese-dictionary/suggest', {
      params: { query, hskLevel: hskFilter ?? undefined },
    })
    setSuggestions(data)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    createMut.mutate()
  }

  const categories = categoriesQ.data ?? []
  const tonePreview = inferToneFromPinyin(form.pinyinTone)

  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <YLTopbar title="Ajouter un mot" zh="添加" subtitle="Saisis en français, chinois ou pinyin" />

      <div style={{ flex: 1, padding: 'clamp(12px, 4vw, 28px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 20, overflow: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <YLFrame pad={24}>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 20 }}>
            Nouveau mot
          </div>

          <div style={{ marginBottom: 18 }}>
            <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>
              Import express · HSK complet
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {([1, 2, 3] as HskLevel[]).map((lvl) => (
                <YLButton
                  key={lvl}
                  type="button"
                  kind="gold"
                  size="sm"
                  disabled={importHskMut.isPending}
                  onClick={() => {
                    if (
                      window.confirm(
                        `Importer tout le vocabulaire HSK ${lvl} dans ton dictionnaire ?`,
                      )
                    ) {
                      importHskMut.mutate(lvl)
                    }
                  }}
                >
                  {importHskMut.isPending && importHskMut.variables === lvl
                    ? `Import HSK ${lvl}…`
                    : `+ HSK ${lvl}`}
                </YLButton>
              ))}
            </div>
            <div style={{ color: '#5c4e33', fontSize: 11, marginTop: 6 }}>
              Ajoute en un clic tous les mots du niveau choisi (les doublons sont ignorés).
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>
              Suggestion · dictionnaire
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="professeur, 老师, laoshi…"
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  background: 'rgba(11,7,6,0.8)',
                  border: '1px solid rgba(212,162,76,0.3)',
                  color: '#f4ead3',
                  borderRadius: 2,
                  outline: 'none',
                }}
              />
              <YLButton type="button" kind="ink" size="md" onClick={() => void suggest()}>
                Suggestions
              </YLButton>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
              <span className="yl-caps" style={{ color: '#8a7953', alignSelf: 'center', fontSize: 10 }}>
                Niveau HSK
              </span>
              {([null, 1, 2, 3] as (HskLevel | null)[]).map((lvl) => {
                const active = hskFilter === lvl
                return (
                  <button
                    key={String(lvl)}
                    type="button"
                    onClick={() => setHskFilter(lvl)}
                    style={{
                      padding: '3px 10px',
                      borderRadius: 999,
                      fontSize: 11,
                      cursor: 'pointer',
                      background: active ? 'rgba(212,162,76,0.2)' : 'transparent',
                      border: active ? '1px solid rgba(212,162,76,0.5)' : '1px solid rgba(212,162,76,0.18)',
                      color: active ? '#f0c674' : '#bfae84',
                      fontFamily: 'inherit',
                    }}
                  >
                    {lvl === null ? 'Tous' : `HSK ${lvl}`}
                  </button>
                )
              })}
            </div>
          </div>

          <Field label="Français" zh="法语" value={form.meaning} onChange={(v) => setForm({ ...form, meaning: v })} accent="#d4a24c" />
          <Field label="Chinois" zh="中文" big value={form.simplified} onChange={(v) => setForm({ ...form, simplified: v })} accent="#f0c674" />
          <Field label="Pinyin" zh="拼音" value={form.pinyinTone} onChange={(v) => setForm({ ...form, pinyinTone: v, pinyinPlain: v })} accent="#bfae84" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 4 }}>
            <div>
              <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>
                Catégorie
              </div>
              <select
                value={form.categoryId || categories[0]?.id || ''}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'rgba(11,7,6,0.8)',
                  border: '1px solid rgba(212,162,76,0.3)',
                  color: '#f4ead3',
                  fontSize: 13,
                  borderRadius: 2,
                  fontFamily: 'inherit',
                }}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <Field label="Notes" zh="笔记" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} accent="#8a7953" />
          </div>

          <form onSubmit={submit}>
            <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'flex-end' }}>
              <YLButton type="button" kind="ghost" onClick={() => navigate(-1)}>
                Annuler
              </YLButton>
              <YLButton type="submit" kind="gold" icon={<YlIcons.Check s={12} />} disabled={createMut.isPending}>
                Enregistrer
              </YLButton>
            </div>
          </form>
        </YLFrame>

        <div>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 10 }}>
            Suggestions du dictionnaire
          </div>
          <div style={{ padding: 16, background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))', border: '1px solid rgba(212,162,76,0.18)' }}>
            {suggestions.length === 0 ? <div style={{ color: '#5c4e33', fontSize: 13 }}>Lance une recherche pour voir des entrées.</div> : null}
            {suggestions.map((s) => {
              const sel = form.simplified === s.simplified
              const t = inferToneFromPinyin(s.pinyinTone)
              return (
                <button
                  key={s.simplified}
                  type="button"
                  onClick={() => {
                    const matchedCat = s.theme
                      ? categories.find((c) => c.name === s.theme)
                      : undefined
                    setForm({
                      ...form,
                      simplified: s.simplified,
                      pinyinTone: s.pinyinTone,
                      pinyinPlain: s.pinyinPlain,
                      meaning: s.meaning,
                      partOfSpeech: s.partOfSpeech ?? null,
                      hskLevel: s.hskLevel ?? null,
                      categoryId: matchedCat?.id ?? form.categoryId,
                    })
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    marginBottom: 6,
                    background: sel ? 'rgba(212,162,76,0.1)' : 'transparent',
                    border: sel ? '1px solid rgba(212,162,76,0.4)' : '1px solid transparent',
                    borderRadius: 2,
                    cursor: 'pointer',
                    display: 'flex',
                    gap: 12,
                    alignItems: 'center',
                    color: 'inherit',
                  }}
                >
                  <div className="yl-zh" style={{ fontSize: 22, color: '#f0c674', minWidth: 54 }}>
                    {s.simplified}
                  </div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ fontSize: 13, color: '#f4ead3' }}>{s.meaning}</div>
                    <div style={{ fontSize: 11, marginTop: 1 }}>
                      <YLPinyin text={s.pinyinTone} tone={t} />
                    </div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 4, fontSize: 10, color: '#8a7953' }}>
                      {s.hskLevel ? <span>HSK {s.hskLevel}</span> : null}
                      {s.partOfSpeech ? <span>· {s.partOfSpeech.toLowerCase()}</span> : null}
                      {s.theme ? <span>· {s.theme}</span> : null}
                    </div>
                  </div>
                  {sel ? <YlIcons.Check s={14} style={{ color: '#6dbf9a' }} /> : null}
                </button>
              )
            })}
          </div>

          <div style={{ padding: 16, marginTop: 14, background: 'rgba(11,7,6,0.5)', border: '1px solid rgba(212,162,76,0.15)' }}>
            <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 10 }}>
              Aperçu de la carte
            </div>
            <div
              style={{
                padding: '20px 16px',
                background: 'linear-gradient(180deg, #efe6d2, #d4c396)',
                borderRadius: 2,
                textAlign: 'center',
                border: '2px solid #8a6a33',
                position: 'relative',
              }}
            >
              <div className="yl-zh" style={{ fontSize: 40, color: '#1a0f0a' }}>
                {form.simplified || '…'}
              </div>
              <div style={{ fontSize: 13, marginTop: 6 }}>
                <YLPinyin text={form.pinyinTone || '—'} tone={tonePreview} />
              </div>
              <div style={{ fontSize: 12, color: '#5a4420', marginTop: 4 }}>{form.meaning || '—'}</div>
              <div style={{ position: 'absolute', top: 6, right: 6 }}>
                <YLSeal text="新" size={20} rotate={-5} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
