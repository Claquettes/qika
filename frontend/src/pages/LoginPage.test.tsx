import { fireEvent, screen, waitFor } from '@testing-library/react'
import { AxiosError } from 'axios'
import type { AxiosResponse } from 'axios'
import { LoginPage } from './LoginPage'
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

const navigateMock = jest.fn()
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => navigateMock,
}))

const httpError = (status: number) =>
  new AxiosError('failed', undefined, undefined, undefined, { status } as AxiosResponse)

const fill = (email: string) => {
  fireEvent.change(screen.getByLabelText(/Email/), { target: { value: email } })
  fireEvent.change(screen.getByLabelText(/Mot de passe/), { target: { value: 'secret-1' } })
}

describe('LoginPage', () => {
  beforeEach(() => {
    jest.resetAllMocks()
    getMock.mockResolvedValue({ data: { totalReviews: 1, totalUsers: 2, totalWords: 3 } })
    postMock.mockResolvedValue({ data: { accessToken: 't', user: { id: 'u1', email: 'a@b.fr' } } })
  })

  it('logs in and opens the home page', async () => {
    renderWithProviders(<LoginPage />)
    fill('a@b.fr')
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/welcome'))
    expect(postMock).toHaveBeenCalledWith('/auth/login', { email: 'a@b.fr', password: 'secret-1' })
  })

  it.each([
    [httpError(401), 'Identifiants invalides'],
    [new AxiosError('Network Error'), 'Serveur injoignable. Réessaie plus tard.'],
  ])('explains why login failed', async (error, message) => {
    postMock.mockRejectedValue(error)
    renderWithProviders(<LoginPage />)
    fill('a@b.fr')
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
    expect(await screen.findByText(message)).toBeInTheDocument()
    expect(navigateMock).not.toHaveBeenCalled()
  })

  it('registers with a normalized email, then logs in', async () => {
    renderWithProviders(<LoginPage />)
    fireEvent.click(screen.getByRole('button', { name: /Pas encore de compte/ }))
    fill('New@B.fr')
    fireEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))
    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/welcome'))
    const body = { email: 'new@b.fr', password: 'secret-1' }
    expect(postMock.mock.calls).toEqual([
      ['/auth/register', body],
      ['/auth/login', body],
    ])
  })

  it('reports an email already in use', async () => {
    postMock.mockRejectedValue(httpError(409))
    renderWithProviders(<LoginPage />)
    fireEvent.click(screen.getByRole('button', { name: /Pas encore de compte/ }))
    fill('a@b.fr')
    fireEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))
    expect(await screen.findByText('Cet email est déjà utilisé')).toBeInTheDocument()
  })
})
