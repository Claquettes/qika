import { fireEvent, screen } from '@testing-library/react'
import App from './App'
import { renderWithProviders } from './test/renderWithProviders'

const responses: Record<string, unknown> = {
  '/users/me': { email: 'a@b.fr', pointsTotal: 250, streakCurrent: 2, streakBest: 5 },
  '/categories': [{ id: 'c1', name: 'Personnes' }],
  '/vocabulary': [],
  '/review/session': [],
  '/stats/public': { totalReviews: 0, totalUsers: 0, totalWords: 0 },
  '/stats/dashboard': {
    totalWordsUnlocked: 0,
    wordsDueToday: 0,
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
    expect(await screen.findByText(/a@b.fr/)).toBeInTheDocument()
    expect(screen.getByText(/Niveau 2 · 250 points/)).toBeInTheDocument()

    for (const [link, heading] of [
      ['Tableau de bord', 'Tableau de bord'],
      ['Réviser', 'Révision'],
      ['Dictionnaire', 'Dictionnaire'],
      ['Catégories', 'Catégories'],
      ['Statistiques', 'Statistiques'],
    ]) {
      fireEvent.click(screen.getByRole('link', { name: link }))
      expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    }

    fireEvent.click(screen.getByRole('button', { name: 'Déconnexion' }))
    expect(await screen.findByRole('heading', { name: 'Connexion' })).toBeInTheDocument()
    expect(localStorage.getItem('token')).toBeNull()
  })

  it('@nr never shows the previous user after logging out, and stops calling the API', async () => {
    localStorage.setItem('token', 't')
    renderWithProviders(<App />)
    await screen.findByText(/a@b.fr/)
    getMock.mockClear()

    fireEvent.click(screen.getByRole('button', { name: 'Déconnexion' }))
    await screen.findByRole('heading', { name: 'Connexion' })
    expect(getMock).not.toHaveBeenCalledWith('/users/me')

    getMock.mockImplementation((url: string) =>
      url === '/users/me' ? new Promise(() => {}) : Promise.resolve({ data: responses[url] }),
    )
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'second@b.fr' } })
    fireEvent.change(screen.getByLabelText(/Mot de passe/), { target: { value: 'secret-2' } })
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
    await screen.findByRole('heading', { name: 'Accueil' })
    expect(screen.queryByText(/a@b.fr/)).not.toBeInTheDocument()
  })
})
