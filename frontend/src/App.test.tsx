import { act, fireEvent, screen, waitFor } from '@testing-library/react'
import App from './App'
import { updateSettings } from './store/settings'
import { renderWithProviders } from './test/renderWithProviders'

const responses: Record<string, unknown> = {
  '/users/me': { email: 'a@b.fr', pointsTotal: 250, streakCurrent: 2, streakBest: 5 },
  '/categories': [{ id: 'c1', name: 'Personnes' }],
  '/vocabulary': [],
  '/review/session': [],
  '/stats/dashboard': {
    totalWordsUnlocked: 3,
    wordsDueToday: 2,
    totalPoints: 0,
    currentStreak: 0,
    bestStreak: 0,
    hardestWords: [],
    recentReviewActivity: [],
    accuracyByMode: [],
  },
  '/stats/overview': {
    dailyPoints: 0,
    reviewedCardsToday: 0,
    correctAnswersToday: 0,
    reviewCount: 0,
    correctCount: 0,
    accuracy: 0,
    dailyTimeline: [],
  },
}

const getMock = jest.fn()
jest.mock('./services/api', () => ({
  api: {
    get: (url: string) => getMock(url),
    post: () => Promise.resolve({ data: { accessToken: 't2', user: { id: 'u2' } } }),
  },
  setAuthToken: (value: string | null) =>
    value ? localStorage.setItem('token', value) : localStorage.removeItem('token'),
}))

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    getMock.mockReset()
    getMock.mockImplementation((url: string) => Promise.resolve({ data: responses[url] }))
    window.history.pushState({}, '', '/')
  })

  it('sends visitors to the login page', () => {
    renderWithProviders(<App />)
    expect(screen.getByRole('heading', { name: 'Connexion' })).toBeInTheDocument()
  })

  it('opens every page from the navigation, then logs out', async () => {
    localStorage.setItem('token', 't')
    renderWithProviders(<App />)
    expect(await screen.findByRole('heading', { name: '2 cartes à réviser' })).toBeInTheDocument()

    for (const [link, heading] of [
      ['Réviser', 'Révision'],
      ['Dictionnaire', 'Dictionnaire'],
      ['Nouveau mot', 'Nouveau mot'],
      ['Catégories', 'Catégories'],
      ['Statistiques', 'Statistiques'],
      ['Paramètres', 'Paramètres'],
      ['Compte', 'Compte'],
    ]) {
      fireEvent.click(screen.getAllByRole('link', { name: link })[0])
      expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument()
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    }
    expect(screen.getByText('Niveau 2')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Se déconnecter' }))
    expect(await screen.findByRole('heading', { name: 'Connexion' })).toBeInTheDocument()
    expect(localStorage.getItem('token')).toBeNull()
  })

  it('shows the first name and the level instead of the email', async () => {
    localStorage.setItem('token', 't')
    getMock.mockImplementation((url: string) =>
      Promise.resolve({
        data:
          url === '/users/me'
            ? { ...(responses[url] as object), firstName: 'Mei' }
            : responses[url],
      }),
    )
    renderWithProviders(<App />)
    const link = screen.getByRole('link', { name: 'Compte' })
    await waitFor(() => expect(link).toHaveTextContent('MMeiNiv. 2'))
    expect(screen.queryByText('a@b.fr')).not.toBeInTheDocument()
  })

  it('changes the language and the theme, and remembers them', async () => {
    localStorage.setItem('token', 't')
    window.history.pushState({}, '', '/settings')
    renderWithProviders(<App />)
    fireEvent.click(await screen.findByLabelText('Sombre'))
    expect(document.documentElement.dataset.theme).toBe('dark')
    fireEvent.click(screen.getByLabelText('English'))
    expect(await screen.findByRole('heading', { name: 'Settings' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Dictionary' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
    expect([localStorage.getItem('language'), localStorage.getItem('theme')]).toEqual([
      'en',
      'dark',
    ])
    act(() => updateSettings({ language: 'fr', theme: 'system' }))
  })

  it('guides a new user whose dictionary is empty', async () => {
    localStorage.setItem('token', 't')
    getMock.mockImplementation((url: string) =>
      Promise.resolve({
        data:
          url === '/stats/dashboard'
            ? { ...(responses[url] as object), totalWordsUnlocked: 0, wordsDueToday: 0 }
            : responses[url],
      }),
    )
    renderWithProviders(<App />)
    expect(await screen.findByText('Ton dictionnaire est vide')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ajouter mes premiers mots' })).toHaveAttribute(
      'href',
      '/words/new',
    )
  })

  it('@nr never shows the previous user after logging out, and stops calling the API', async () => {
    localStorage.setItem('token', 't')
    renderWithProviders(<App />)
    await screen.findByText(/a@b.fr/)
    fireEvent.click(screen.getByRole('link', { name: 'Compte' }))
    getMock.mockClear()

    fireEvent.click(await screen.findByRole('button', { name: 'Se déconnecter' }))
    await screen.findByRole('heading', { name: 'Connexion' })
    expect(getMock).not.toHaveBeenCalledWith('/users/me')

    getMock.mockImplementation((url: string) =>
      url === '/users/me' ? new Promise(() => {}) : Promise.resolve({ data: responses[url] }),
    )
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'second@b.fr' } })
    fireEvent.change(screen.getByLabelText(/Mot de passe/), { target: { value: 'secret-2' } })
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
    await screen.findByRole('heading', { name: '2 cartes à réviser' })
    expect(screen.queryByText(/a@b.fr/)).not.toBeInTheDocument()
  })
})
