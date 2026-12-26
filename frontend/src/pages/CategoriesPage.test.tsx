import { fireEvent, screen, waitFor } from '@testing-library/react'
import { AxiosError } from 'axios'
import type { AxiosResponse } from 'axios'
import { CategoriesPage } from './CategoriesPage'
import { renderWithProviders } from '../test/renderWithProviders'

const apiMock = { get: jest.fn(), post: jest.fn(), patch: jest.fn(), delete: jest.fn() }
jest.mock('../services/api', () => ({
  api: {
    get: (...args: unknown[]) => apiMock.get(...args),
    post: (...args: unknown[]) => apiMock.post(...args),
    patch: (...args: unknown[]) => apiMock.patch(...args),
    delete: (...args: unknown[]) => apiMock.delete(...args),
  },
  setAuthToken: jest.fn(),
}))

const type = (value: string) =>
  fireEvent.change(screen.getByLabelText('Nom'), { target: { value } })

describe('CategoriesPage', () => {
  beforeEach(() => {
    jest.resetAllMocks()
    apiMock.get.mockImplementation((url: string) =>
      Promise.resolve({ data: url === '/categories' ? [{ id: 'c1', name: 'Animaux' }] : [] }),
    )
    apiMock.post.mockResolvedValue({ data: {} })
    apiMock.patch.mockResolvedValue({ data: {} })
  })

  it('creates and renames a category', async () => {
    renderWithProviders(<CategoriesPage />)
    expect(await screen.findByRole('link', { name: 'Animaux' })).toHaveAttribute(
      'href',
      '/dictionary?category=c1',
    )
    fireEvent.click(screen.getByRole('button', { name: 'Nouvelle catégorie' }))
    type(' Voyage ')
    fireEvent.click(screen.getByRole('button', { name: 'Créer' }))
    await waitFor(() => expect(apiMock.post).toHaveBeenCalledWith('/categories', { name: 'Voyage' }))

    fireEvent.click(screen.getByRole('button', { name: 'Modifier Animaux' }))
    type('Bêtes')
    fireEvent.click(screen.getByRole('button', { name: 'Renommer' }))
    await waitFor(() =>
      expect(apiMock.patch).toHaveBeenCalledWith('/categories/c1', { name: 'Bêtes' }),
    )
  })

  it('explains why a category that still has words cannot be deleted', async () => {
    apiMock.delete.mockRejectedValue(
      new AxiosError('failed', undefined, undefined, undefined, { status: 400 } as AxiosResponse),
    )
    renderWithProviders(<CategoriesPage />)
    fireEvent.click(await screen.findByRole('button', { name: 'Modifier Animaux' }))
    fireEvent.click(screen.getByRole('button', { name: 'Supprimer' }))
    fireEvent.click(screen.getByRole('button', { name: 'Supprimer' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('contient encore des mots')
  })
})
