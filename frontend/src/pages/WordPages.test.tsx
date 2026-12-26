import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AddWordPage } from './AddWordPage'
import { DictionaryPage } from './DictionaryPage'
import { EditWordPage } from './EditWordPage'

const apiMock = { get: jest.fn(), post: jest.fn(), patch: jest.fn(), delete: jest.fn() }
jest.mock('../services/api', () => ({
  api: {
    get: (...args: unknown[]) => apiMock.get(...args),
    post: (...args: unknown[]) => apiMock.post(...args),
    patch: (...args: unknown[]) => apiMock.patch(...args),
    delete: (...args: unknown[]) => apiMock.delete(...args),
  },
}))

const word = {
  id: 'w1',
  userId: 'u1',
  simplified: '老师',
  traditional: '老師',
  pinyinTone: 'lǎoshī',
  pinyinPlain: 'laoshi',
  meaning: 'professeur',
  notes: null,
  categoryId: 'c1',
  category: { id: 'c1', name: 'Personnes' },
  hskLevel: 1,
  partOfSpeech: 'NOUN',
  timesSeen: 4,
  timesCorrect: 3,
  timesWrong: 1,
  nextReviewAt: '2999-01-01T00:00:00.000Z',
}
const suggestion = { ...word, theme: 'Personnes' }

const open = (path: string) =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/dictionary" element={<DictionaryPage />} />
          <Route path="/words/new" element={<AddWordPage />} />
          <Route path="/words/:id/edit" element={<EditWordPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )

describe('word pages', () => {
  beforeEach(() => {
    jest.resetAllMocks()
    apiMock.get.mockImplementation((url: string) => {
      if (url === '/categories') return Promise.resolve({ data: [{ id: 'c1', name: 'Personnes' }] })
      if (url === '/chinese-dictionary/suggest') return Promise.resolve({ data: [suggestion] })
      if (url === '/vocabulary/w1') return Promise.resolve({ data: word })
      return Promise.resolve({ data: [word] })
    })
    for (const method of [apiMock.post, apiMock.patch, apiMock.delete]) {
      method.mockResolvedValue({ data: {} })
    }
  })

  it('searches the dictionary and filters due words', async () => {
    open('/dictionary')
    expect(await screen.findByRole('link', { name: '老师' })).toBeInTheDocument()

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: ' laoshi ' } })
    fireEvent.click(screen.getByRole('button', { name: 'Chercher' }))
    await waitFor(() =>
      expect(apiMock.get).toHaveBeenCalledWith('/vocabulary', {
        params: expect.objectContaining({ search: 'laoshi' }),
      }),
    )

    fireEvent.click(screen.getByLabelText('À réviser seulement'))
    expect(await screen.findByText('0 mot(s)')).toBeInTheDocument()
  })

  it('adds a word from a suggestion', async () => {
    open('/words/new')
    await screen.findByRole('option', { name: 'Personnes' })
    fireEvent.change(screen.getByLabelText('Mot à chercher'), { target: { value: 'prof' } })
    fireEvent.click(screen.getByRole('button', { name: 'Suggestions' }))
    fireEvent.click(await screen.findByRole('button', { name: /老师/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }))

    expect(await screen.findByRole('heading', { name: 'Dictionnaire' })).toBeInTheDocument()
    expect(apiMock.post).toHaveBeenCalledWith('/vocabulary', {
      simplified: '老师',
      traditional: '老師',
      pinyinTone: 'lǎoshī',
      pinyinPlain: 'laoshi',
      meaning: 'professeur',
      notes: undefined,
      categoryId: 'c1',
      hskLevel: 1,
      partOfSpeech: 'NOUN',
    })
  })

  it('sends only the fields accepted by the API when editing', async () => {
    open('/words/w1/edit')
    fireEvent.change(await screen.findByLabelText('Pinyin'), { target: { value: 'xuéshēng' } })
    await screen.findByRole('option', { name: 'Personnes' })
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }))

    await waitFor(() => expect(apiMock.patch).toHaveBeenCalled())
    expect(apiMock.patch).toHaveBeenCalledWith('/vocabulary/w1', {
      simplified: '老师',
      traditional: '老師',
      pinyinTone: 'xuéshēng',
      pinyinPlain: 'xuesheng',
      meaning: 'professeur',
      notes: undefined,
      categoryId: 'c1',
    })
  })

  it('deletes a word only after confirmation', async () => {
    const confirm = jest.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValue(true)
    open('/words/w1/edit')
    const button = await screen.findByRole('button', { name: 'Supprimer ce mot' })
    fireEvent.click(button)
    expect(apiMock.delete).not.toHaveBeenCalled()
    fireEvent.click(button)
    await waitFor(() => expect(apiMock.delete).toHaveBeenCalledWith('/vocabulary/w1'))
    confirm.mockRestore()
  })
})
