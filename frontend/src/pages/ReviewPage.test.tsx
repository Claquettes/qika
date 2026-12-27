import { fireEvent, screen, waitFor } from '@testing-library/react'
import { ReviewPage } from './ReviewPage'
import { updateSettings } from '../store/settings'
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

const speakMock = jest.fn()
const prepareMock = jest.fn()
jest.mock('../services/speech', () => ({
  cancelSpeech: jest.fn(),
  prepareSpeech: (...args: unknown[]) => prepareMock(...args),
  useSpeechLoading: () => false,
  speakChinese: (...args: unknown[]) => speakMock(...args),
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
    updateSettings({ playAnswer: true })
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

    expect(await screen.findByLabelText('1 sur 2')).toBeInTheDocument()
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
    fireEvent.click(screen.getByRole('combobox', { name: 'Sens de révision' }))
    fireEvent.click(screen.getByRole('option', { name: 'Pinyin → chinois' }))
    expect(await screen.findByRole('heading', { name: 'lǎoshī' })).toBeInTheDocument()
  })

  it('explains an empty session and requests every card in free training', async () => {
    mockSession([])
    renderWithProviders(<ReviewPage />)
    expect(await screen.findByText(/Aucune carte à réviser/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Entraînement libre' }))
    await waitFor(() =>
      expect(getMock).toHaveBeenLastCalledWith('/review/session', {
        params: expect.objectContaining({ training: true }),
      }),
    )
  })

  it('can be driven from the keyboard, except while typing or in a dialog', async () => {
    mockSession([teacher])
    renderWithProviders(<ReviewPage />)
    await screen.findByRole('heading', { name: 'professeur' })

    fireEvent.keyDown(document.body, { key: '3' })
    expect(postMock).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Filtres' }))
    fireEvent.keyDown(document.body, { key: ' ' })
    expect(screen.queryByText('老师')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Terminé' }))

    fireEvent.keyDown(document.body, { key: ' ' })
    expect(screen.getByText('老师')).toBeInTheDocument()
    fireEvent.keyDown(document.body, { key: '3' })
    await waitFor(() =>
      expect(postMock).toHaveBeenCalledWith('/review/submit', {
        wordId: 'w1',
        mode: 'FRENCH_TO_CHINESE',
        rating: 'GOOD',
      }),
    )
  })

  const chooseMode = async (name: string) => {
    await screen.findByRole('button', { name: 'Révéler la réponse' })
    fireEvent.click(screen.getByRole('combobox', { name: 'Sens de révision' }))
    fireEvent.click(screen.getByRole('option', { name }))
    await screen.findByRole('button', { name: 'Révéler la réponse' })
  }

  it('reads a Chinese answer aloud, inside the tap that reveals it', async () => {
    mockSession([teacher])
    renderWithProviders(<ReviewPage />)
    await screen.findByRole('heading', { name: 'professeur' })
    expect(speakMock).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Révéler la réponse' }))
    expect(speakMock.mock.calls).toEqual([['老师']])
  })

  it('@nr stays silent when the answer shows, if the setting says so', async () => {
    updateSettings({ playAnswer: false })
    mockSession([teacher])
    renderWithProviders(<ReviewPage />)
    await screen.findByRole('heading', { name: 'professeur' })
    fireEvent.click(screen.getByRole('button', { name: 'Révéler la réponse' }))
    expect(speakMock).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Écouter 老师' }))
    expect(speakMock.mock.lastCall![0]).toBe('老师')
  })

  it('@nr reads an audio question once, not again with the answer', async () => {
    mockSession([teacher])
    renderWithProviders(<ReviewPage />)
    await chooseMode('Audio → sens')
    expect(speakMock).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: 'Révéler la réponse' }))
    expect(speakMock).toHaveBeenCalledTimes(1)
  })

  it('prepares the sound of this card and of the next ones', async () => {
    mockSession([teacher, { ...teacher, id: 'w2', simplified: '学生' }])
    renderWithProviders(<ReviewPage />)
    await screen.findByRole('heading', { name: 'professeur' })
    expect(prepareMock.mock.calls.map(([text]) => text as string)).toEqual(['老师', '学生'])
  })

  it('switches to sentences of the chosen length, without touching the reviews', async () => {
    mockSession([teacher])
    const { container } = renderWithProviders(<ReviewPage />)
    await screen.findByRole('heading', { name: 'professeur' })
    expect(screen.queryByRole('slider')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('radio', { name: 'Phrases' }))
    const slider = await screen.findByRole('slider', { name: /Longueur/ })
    fireEvent.change(slider, { target: { value: '6' } })
    expect(slider).toHaveAttribute('aria-valuetext', '6 caractères')
    expect(localStorage.getItem('sentenceLength')).toBe('6')

    expect(await screen.findByLabelText('Carte 1 sur 20')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Révéler la réponse' }))
    const chinese = container.querySelector('.answer-zh')!.textContent!
    expect(chinese.replace(/[，。？]/g, '')).toHaveLength(6)

    // A missed sentence comes back at the end.
    fireEvent.click(screen.getByRole('button', { name: 'Encore' }))
    expect(screen.getByLabelText('Carte 2 sur 21')).toBeInTheDocument()
    expect(postMock).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('radio', { name: 'Mots' }))
    expect(await screen.findByRole('heading', { name: 'professeur' })).toBeInTheDocument()
  })

  it('finishes a session of sentences with the first-try score', async () => {
    mockSession([])
    renderWithProviders(<ReviewPage />)
    fireEvent.click(screen.getByRole('radio', { name: 'Phrases' }))
    await screen.findByLabelText('Carte 1 sur 20')
    answer('Encore')
    for (let i = 0; i < 20; i++) answer('Bien')
    expect(await screen.findByLabelText('19 sur 20')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Nouvelles phrases' }))
    expect(await screen.findByLabelText('Carte 1 sur 20')).toBeInTheDocument()
  })
})
