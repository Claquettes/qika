import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { memo, useEffect, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { CategoryTag, EmptyState, HskFilter, SelectRow, SwitchRow } from '../components/controls'
import { Dialog } from '../components/Dialog'
import { Icon } from '../components/Icon'
import { PronunciationButton } from '../components/PronunciationButton'
import { QueryStatus } from '../components/QueryStatus'
import { useCategories } from '../hooks/useCategories'
import { useDebounced } from '../hooks/useDebounced'
import { useIsMobile } from '../hooks/useIsMobile'
import { t } from '../i18n'
import { api } from '../services/api'
import { isDue } from '../types/vocabulary'
import type { Word } from '../types/vocabulary'
import { categoryOptions, formatNumber, nextReviewLabel, plural, successRate } from '../utils/format'

const PEEK_EXIT_MS = 220
const sortOptions = () => [
  { value: 'newest', label: t('Plus récents') },
  { value: 'oldest', label: t('Plus anciens') },
  { value: 'hardest', label: t('Plus difficiles') },
  { value: 'mostReviewed', label: t('Plus révisés') },
]
const noFilters = { categoryId: '', hskLevel: '', sort: 'newest', dueOnly: false }

export function DictionaryPage() {
  const isMobile = useIsMobile()
  const [params] = useSearchParams()
  const [searchInput, setSearchInput] = useState('')
  const [filters, setFilters] = useState({
    ...noFilters,
    categoryId: params.get('category') ?? '',
  })
  const [filterAnchor, setFilterAnchor] = useState<{ top: number; right: number } | null>(null)
  const [filtering, setFiltering] = useState(false)
  const search = useDebounced(searchInput.trim())
  const { categoryId, hskLevel, sort, dueOnly } = filters

  const categoriesQ = useCategories()
  const wordsQ = useQuery({
    queryKey: ['vocabulary', 'list', { search, categoryId, hskLevel, sort }],
    queryFn: async () =>
      (
        await api.get<Word[]>('/vocabulary', {
          params: {
            search: search || undefined,
            categoryId: categoryId || undefined,
            hskLevel: hskLevel || undefined,
            sort,
            limit: 6000,
          },
        })
      ).data,
    placeholderData: keepPreviousData,
  })

  const words = (wordsQ.data ?? []).filter((w) => !dueOnly || isDue(w))
  const activeFilters = [categoryId, hskLevel, dueOnly].filter(Boolean).length
  const { open, closing, close } = usePeekState()
  const selectedId = open && !closing ? open.split('/')[2] : undefined

  return (
    <div className="dictionary" data-peek={open && !closing ? '' : undefined}>
      <div className="page words" inert={Boolean(open) && isMobile}>
        <header className="toolbar">
          <h1>{isMobile ? t('Mots') : t('Dictionnaire')}</h1>
          <span className="count" role="status">
            {wordsQ.data ? (
              <span aria-label={plural(words.length, 'mot')}>{formatNumber(words.length)}</span>
            ) : null}
          </span>
          <label className="search">
            <Icon name="search" />
            <input
              type="search"
              aria-label={t('Rechercher')}
              placeholder={t('Rechercher')}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </label>
          <button
            type="button"
            className="button filter-button"
            aria-label={activeFilters ? t('Filtrer ({n} actifs)', { n: activeFilters }) : t('Filtrer')}
            data-active={activeFilters ? '' : undefined}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              setFilterAnchor({ top: rect.bottom + 8, right: window.innerWidth - rect.right })
              setFiltering(true)
            }}
          >
            <Icon name="filter" />
            <span>{t('Filtrer')}</span>
          </button>
          <Link to="/words/new" className="button primary add-button" aria-label={t('Nouveau mot')}>
            <Icon name="plus" />
          </Link>
        </header>

        <div className="table">
          <div className="row table-head" aria-hidden="true">
            <span className="zh-cell">{t('Chinois')}</span>
            <span className="pinyin">Pinyin</span>
            <span className="meaning">{t('Français')}</span>
            <span className="category">{t('Catégorie')}</span>
            <span className="hsk">HSK</span>
            <span className="rate">{t('Réussite')}</span>
            <span className="next">{t('Révision')}</span>
          </div>
          <QueryStatus query={wordsQ} rows={10} />
          <ul data-stale={wordsQ.isPlaceholderData ? '' : undefined}>
            {words.map((word) => (
              <Row key={word.id} word={word} selected={word.id === selectedId} />
            ))}
          </ul>
          {wordsQ.data && words.length === 0 ? (
            search || activeFilters ? (
              <EmptyState
                title={t('Aucun mot trouvé')}
                actions={
                  <button
                    type="button"
                    className="button"
                    onClick={() => {
                      setSearchInput('')
                      setFilters({ ...noFilters, sort })
                    }}
                  >
                    {t('Tout afficher')}
                  </button>
                }
              >
                {t('Essaie une autre recherche ou d’autres filtres.')}
              </EmptyState>
            ) : (
              <EmptyState
                title={t('Ton dictionnaire est vide')}
                actions={
                  <Link to="/words/new" className="button primary">
                    {t('Ajouter mes premiers mots')}
                  </Link>
                }
              >
                {t('Importe un niveau HSK entier, ou ajoute tes propres mots.')}
              </EmptyState>
            )
          ) : null}
        </div>
      </div>

      <Dialog
        open={filtering}
        title={t('Filtrer')}
        anchor={filterAnchor}
        onClose={() => setFiltering(false)}
      >
        <HskFilter value={hskLevel} onChange={(v) => setFilters({ ...filters, hskLevel: v })} />
        <SelectRow
          label={t('Catégorie')}
          value={categoryId}
          options={categoryOptions(categoriesQ.data)}
          onChange={(v) => setFilters({ ...filters, categoryId: v })}
        />
        <SelectRow
          label={t('Trier par')}
          value={sort}
          options={sortOptions()}
          onChange={(v) => setFilters({ ...filters, sort: v })}
        />
        <SwitchRow
          label={t('À réviser seulement')}
          checked={dueOnly}
          onChange={(v) => setFilters({ ...filters, dueOnly: v })}
        />
        <div className="dialog-actions">
          <button
            type="button"
            className="button"
            disabled={!activeFilters}
            onClick={() => setFilters({ ...noFilters, sort })}
          >
            {t('Effacer')}
          </button>
          <button type="button" className="button primary" onClick={() => setFiltering(false)}>
            {t('Voir {words}', { words: plural(words.length, 'mot') })}
          </button>
        </div>
      </Dialog>

      {open ? (
        <aside
          className="peek"
          aria-label={t('Détail')}
          data-closing={closing ? '' : undefined}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && !e.defaultPrevented) close()
          }}
        >
          <Outlet context={{ close }} />
        </aside>
      ) : null}
    </div>
  )
}

/** The panel is a route: it slides out first, then the address changes. */
function usePeekState() {
  const { pathname, key } = useLocation()
  const navigate = useNavigate()
  const [closingKey, setClosingKey] = useState<string | null>(null)
  const open = pathname.startsWith('/words/') ? pathname : null
  const closing = closingKey === key

  useEffect(() => {
    if (!closing) return
    const timer = setTimeout(() => navigate('/dictionary'), PEEK_EXIT_MS)
    return () => clearTimeout(timer)
  }, [closing, navigate])

  return { open, closing, close: () => setClosingKey(key) }
}

const Row = memo(function Row({ word, selected }: { word: Word; selected: boolean }) {
  const due = isDue(word)
  return (
    <li className="row" data-selected={selected ? '' : undefined}>
      <Link to={`/words/${word.id}/edit`} className="zh zh-cell" lang="zh-Hans">
        {word.simplified}
      </Link>
      <span className="pinyin">{word.pinyinTone}</span>
      <span className="meaning">{word.meaning}</span>
      <span className="category">
        <CategoryTag category={word.category} />
      </span>
      <span className="hsk">{word.hskLevel ?? '–'}</span>
      <span className="rate">{successRate(word) ?? '–'}</span>
      <span className="next" data-due={due ? '' : undefined}>
        {nextReviewLabel(word)}
      </span>
      <PronunciationButton text={word.simplified} />
    </li>
  )
})
