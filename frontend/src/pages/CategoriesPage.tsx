import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/controls'
import { ConfirmDialog, Dialog } from '../components/Dialog'
import { Icon } from '../components/Icon'
import { QueryStatus } from '../components/QueryStatus'
import { useCategories } from '../hooks/useCategories'
import { useIsMobile } from '../hooks/useIsMobile'
import { t } from '../i18n'
import { api } from '../services/api'
import { useToast } from '../store/toast'
import { isDue } from '../types/vocabulary'
import type { Category, Word } from '../types/vocabulary'
import { categoryHue, plural } from '../utils/format'

export function CategoriesPage() {
  const queryClient = useQueryClient()
  const toast = useToast()
  const isMobile = useIsMobile()
  const [name, setName] = useState('')
  const [edited, setEdited] = useState<Category | null>(null)
  const [dialog, setDialog] = useState<'edit' | 'delete' | null>(null)
  const categoriesQ = useCategories()
  const wordsQ = useQuery({
    queryKey: ['vocabulary', 'all'],
    queryFn: async () => (await api.get<Word[]>('/vocabulary', { params: { limit: 6000 } })).data,
  })

  const done = (message: string) => {
    setDialog(null)
    toast(message)
    void queryClient.invalidateQueries({ queryKey: ['categories'] })
    void queryClient.invalidateQueries({ queryKey: ['vocabulary'] })
  }

  const saveMut = useMutation({
    mutationFn: () =>
      edited
        ? api.patch(`/categories/${edited.id}`, { name: name.trim() })
        : api.post('/categories', { name: name.trim() }),
    onSuccess: () => done(edited ? t('Catégorie renommée') : t('Catégorie créée')),
  })
  const removeMut = useMutation({
    mutationFn: (id: string) => api.delete(`/categories/${id}`),
    onSuccess: () => done(t('Catégorie supprimée')),
  })

  const openEditor = (category: Category | null) => {
    saveMut.reset()
    removeMut.reset()
    setEdited(category)
    setName(category?.name ?? '')
    setDialog('edit')
  }

  const removeError =
    axios.isAxiosError(removeMut.error) && removeMut.error.response?.status === 400
      ? t('Cette catégorie contient encore des mots : déplace-les ou supprime-les d’abord.')
      : t('La catégorie n’a pas pu être supprimée.')

  return (
    <div className="page categories">
      <header className="toolbar">
        {isMobile ? (
          <Link to="/account" className="icon-button" aria-label={t('Retour au compte')}>
            <Icon name="back" size={20} />
          </Link>
        ) : null}
        <h1>{t('Catégories')}</h1>
        <span className="count">{categoriesQ.data?.length}</span>
        <span className="spacer" />
        <button
          type="button"
          className="button primary add-button"
          aria-label={t('Nouvelle catégorie')}
          onClick={() => openEditor(null)}
        >
          <Icon name="plus" />
        </button>
      </header>

      <QueryStatus query={categoriesQ} rows={8} />
      {categoriesQ.data?.length === 0 ? (
        <EmptyState title={t('Aucune catégorie')}>{t('Crée la première pour ranger tes mots.')}</EmptyState>
      ) : null}
      <ul className="category-grid">
        {(categoriesQ.data ?? []).map((c) => {
          const words = wordsQ.data?.filter((w) => w.categoryId === c.id)
          const due = words?.filter(isDue).length ?? 0
          return (
            <li key={c.id}>
              <i className="swatch" style={{ '--hue': categoryHue(c.id) }} aria-hidden="true" />
              <Link to={`/dictionary?category=${c.id}`}>{c.name}</Link>
              <span className="count">{words?.length}</span>
              {due > 0 ? <span className="due">{t('{n} à réviser', { n: due })}</span> : null}
              <button
                type="button"
                className="icon-button"
                aria-label={t('Modifier {name}', { name: c.name })}
                onClick={() => openEditor(c)}
              >
                <Icon name="more" />
              </button>
            </li>
          )
        })}
      </ul>

      <Dialog
        open={dialog === 'edit'}
        title={edited ? t('Modifier la catégorie') : t('Nouvelle catégorie')}
        onClose={() => setDialog(null)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (name.trim() === edited?.name) setDialog(null)
            else if (name.trim()) saveMut.mutate()
          }}
        >
          <label className="field">
            <span>{t('Nom')}</span>
            <input
              required
              placeholder={t('Voyage, cuisine, travail')}
              autoComplete="off"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          {saveMut.isError ? (
            <p role="alert" className="error">
              {t('Enregistrement impossible. Ce nom existe peut-être déjà.')}
            </p>
          ) : null}
          <div className="dialog-actions">
            {edited ? (
              <button
                type="button"
                className="button quiet-danger"
                onClick={() => setDialog('delete')}
              >
                {t('Supprimer')}
              </button>
            ) : (
              <button type="button" className="button" onClick={() => setDialog(null)}>
                {t('Annuler')}
              </button>
            )}
            <button type="submit" className="button primary" disabled={saveMut.isPending}>
              {edited ? t('Renommer') : t('Créer')}
            </button>
          </div>
        </form>
      </Dialog>
      <ConfirmDialog
        open={dialog === 'delete'}
        title={t('Supprimer « {name} » ?', { name: edited?.name ?? '' })}
        body={t('Seule une catégorie vide peut être supprimée. Celle-ci contient {words}.', {
          words: plural(
            wordsQ.data?.filter((w) => w.categoryId === edited?.id).length ?? 0,
            'mot',
          ),
        })}
        action={t('Supprimer')}
        danger
        pending={removeMut.isPending}
        error={removeMut.isError ? removeError : null}
        onConfirm={() => edited && removeMut.mutate(edited.id)}
        onClose={() => setDialog(null)}
      />
    </div>
  )
}
