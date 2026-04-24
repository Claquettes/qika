import { fireEvent, screen } from '@testing-library/react'
import { ReviewPage } from './ReviewPage'
import { renderWithProviders } from '../test/renderWithProviders'

const getMock = jest.fn()
const postMock = jest.fn()
jest.mock('../services/api', () => ({
  api: { get: (...args: unknown[]) => getMock(...args), post: (...args: unknown[]) => postMock(...args) },
}))

describe('ReviewPage', () => {
  beforeEach(() => {
    getMock.mockImplementation((url: string) => {
      if (url === '/casino/wallet') {
        return Promise.resolve({ data: { chipsBalance: 0, dollarsBalance: 0 } })
      }
      return Promise.resolve({
        data: [{ id: 'w1', simplified: '老师', pinyinTone: 'lǎoshī', meaning: 'teacher' }],
      })
    })
    postMock.mockResolvedValue({ data: { pointsAwarded: 5 } })
  })

  it('reveals answer and submits rating', async () => {
    renderWithProviders(<ReviewPage />)
    expect(await screen.findByText('teacher')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Révéler la réponse/i }))
    expect(screen.getByText(/lǎoshī/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Bien' }))
  })
})
