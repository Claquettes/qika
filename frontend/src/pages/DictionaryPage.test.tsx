import { fireEvent, screen } from '@testing-library/react'
import { DictionaryPage } from './DictionaryPage'
import { renderWithProviders } from '../test/renderWithProviders'

const getMock = jest.fn()
jest.mock('../services/api', () => ({
  api: { get: (...args: unknown[]) => getMock(...args) },
}))

describe('DictionaryPage', () => {
  beforeEach(() => {
    getMock.mockResolvedValue({
      data: [
        {
          id: 'w1',
          simplified: '老师',
          pinyinTone: 'lǎoshī',
          meaning: 'teacher',
          timesSeen: 5,
          timesCorrect: 4,
          timesWrong: 1,
          nextReviewAt: new Date(Date.now() + 86400000).toISOString(),
          category: { id: 'c1', name: 'Default' },
        },
      ],
    })
  })

  it('renders vocabulary list and supports search', async () => {
    renderWithProviders(<DictionaryPage />)
    expect(await screen.findByText(/老师/)).toBeInTheDocument()
    fireEvent.change(screen.getByPlaceholderText(/Chercher/i), {
      target: { value: 'laoshi' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Chercher/i }))
    expect(await screen.findByText(/teacher/)).toBeInTheDocument()
  })
})
