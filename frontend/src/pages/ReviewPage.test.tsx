import { fireEvent, screen, waitFor } from '@testing-library/react'
import { ReviewPage } from './ReviewPage'
import { renderWithProviders } from '../test/renderWithProviders'

const getMock = jest.fn()
const postMock = jest.fn()
jest.mock('../services/api', () => ({
  api: {
    get: (...args: unknown[]) => getMock(...args),
    post: (...args: unknown[]) => postMock(...args),
  },
  setAuthToken: jest.fn(),
}))

const teacher = { id: 'w1', simplified: '老师', pinyinTone: 'lǎoshī', meaning: 'professeur' }
const student = { id: 'w2', simplified: '学生', pinyinTone: 'xuéshēng', meaning: 'élève' }

const mockSession = (cards: unknown[]) =>
  getMock.mockImplementation((url: string) =>
    Promise.resolve({ data: url === '/review/session' ? cards : [] }),
  )

const answer = (label: string) => {
  fireEvent.click(screen.getByRole('button', { name: 'Révéler la réponse' }))
  fireEvent.click(screen.getByRole('button', { name: label }))
}

describe('ReviewPage', () => {
  beforeEach(() => {
    jest.resetAllMocks()
    postMock.mockResolvedValue({ data: {} })
  })

  it('goes through the whole session and shows the score', async () => {
    mockSession([teacher, student])
    renderWithProviders(<ReviewPage />)

    expect(await screen.findByRole('heading', { name: 'professeur' })).toBeInTheDocument()
    expect(screen.queryByText(/老师/)).not.toBeInTheDocument()
    answer('Bien')
    expect(await screen.findByRole('heading', { name: 'élève' })).toBeInTheDocument()
    answer('Encore')

    expect(await screen.findByText('1 bonne(s) réponse(s) sur 2')).toBeInTheDocument()
    expect(postMock.mock.calls).toEqual([
      ['/review/submit', { wordId: 'w1', mode: 'FRENCH_TO_CHINESE', rating: 'GOOD' }],
      ['/review/submit', { wordId: 'w2', mode: 'FRENCH_TO_CHINESE', rating: 'AGAIN' }],
    ])

    fireEvent.click(screen.getByRole('button', { name: 'Nouvelle session' }))
    expect(await screen.findByRole('heading', { name: 'professeur' })).toBeInTheDocument()
  })

  it('stays on the card when the answer could not be saved', async () => {
    mockSession([teacher])
    postMock.mockRejectedValue(new Error('down'))
    renderWithProviders(<ReviewPage />)
    await screen.findByRole('heading', { name: 'professeur' })
    answer('Bien')
    expect(await screen.findByRole('alert')).toHaveTextContent('pas été enregistrée')
    expect(screen.getByRole('heading', { name: 'professeur' })).toBeInTheDocument()
  })

  it('shows the pinyin first in pinyin mode', async () => {
    mockSession([teacher])
    renderWithProviders(<ReviewPage />)
    await screen.findByRole('heading', { name: 'professeur' })
    fireEvent.change(screen.getByLabelText('Mode'), { target: { value: 'PINYIN_TO_CHINESE' } })
    expect(await screen.findByRole('heading', { name: 'lǎoshī' })).toBeInTheDocument()
  })

  it('explains an empty session and requests every card in free training', async () => {
    mockSession([])
    renderWithProviders(<ReviewPage />)
    expect(await screen.findByText(/Aucune carte à réviser/)).toBeInTheDocument()
    fireEvent.click(screen.getByLabelText(/Entraînement libre/))
    await waitFor(() =>
      expect(getMock).toHaveBeenLastCalledWith('/review/session', {
        params: expect.objectContaining({ training: true }),
      }),
    )
  })
})
