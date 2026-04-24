import { fireEvent, screen, waitFor } from '@testing-library/react'
import { AddWordPage } from './AddWordPage'
import { renderWithProviders } from '../test/renderWithProviders'

const getMock = jest.fn()
const postMock = jest.fn()
jest.mock('../services/api', () => ({
  api: { get: (...args: unknown[]) => getMock(...args), post: (...args: unknown[]) => postMock(...args) },
}))

const navigateMock = jest.fn()
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom')
  return { ...actual, useNavigate: () => navigateMock }
})

describe('AddWordPage', () => {
  beforeEach(() => {
    navigateMock.mockReset()
    getMock.mockReset()
    postMock.mockReset()
    getMock.mockImplementation((url: string) => {
      if (url.includes('/categories')) {
        return Promise.resolve({ data: [{ id: 'c1', name: 'People' }] })
      }
      if (url.includes('suggest')) {
        return Promise.resolve({
          data: [
            {
              simplified: '老师',
              pinyinTone: 'lǎoshī',
              pinyinPlain: 'laoshi',
              meaning: 'teacher',
            },
          ],
        })
      }
      return Promise.resolve({ data: [] })
    })
    postMock.mockResolvedValue({ data: { id: 'w1' } })
  })

  it('loads suggestions and submits', async () => {
    renderWithProviders(<AddWordPage />)
    await screen.findByText('People')
    fireEvent.change(screen.getByPlaceholderText(/professeur/i), { target: { value: 'laoshi' } })
    fireEvent.click(screen.getByRole('button', { name: /Suggestions/i }))
    const pick = await screen.findByText('老师')
    fireEvent.click(pick.closest('button')!)
    fireEvent.click(screen.getByRole('button', { name: /Enregistrer/i }))
    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/dictionary'))
  })
})
