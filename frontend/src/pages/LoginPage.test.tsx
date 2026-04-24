import { fireEvent, screen, waitFor } from '@testing-library/react'
import { LoginPage } from './LoginPage'
import { renderWithProviders } from '../test/renderWithProviders'

const postMock = jest.fn()
jest.mock('../services/api', () => ({
  api: { post: (...args: unknown[]) => postMock(...args) },
  setAuthToken: jest.fn(),
}))

const navigateMock = jest.fn()
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom')
  return { ...actual, useNavigate: () => navigateMock }
})

describe('LoginPage', () => {
  beforeEach(() => {
    navigateMock.mockReset()
    postMock.mockReset()
    postMock.mockResolvedValue({
      data: { accessToken: 'token', user: { id: 'u1', email: 'user@example.com' } },
    })
  })

  it('renders and submits login form', async () => {
    renderWithProviders(<LoginPage />)
    const inputs = screen.getAllByRole('textbox')
    fireEvent.change(inputs[0], { target: { value: 'user@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /Entrer/i }))
    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/welcome'))
  })

  it('shows error on invalid credentials', async () => {
    postMock.mockRejectedValue(new Error('Unauthorized'))
    renderWithProviders(<LoginPage />)
    fireEvent.click(screen.getByRole('button', { name: /Entrer/i }))
    await waitFor(() => expect(screen.getByText('Identifiants invalides')).toBeInTheDocument())
  })
})
