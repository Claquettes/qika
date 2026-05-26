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

  it('PINYIN_TO_CHINESE : affiche le pinyin en face avant et masque le caractère', async () => {
    renderWithProviders(<ReviewPage />)
    // Wait for card to load then open the filter sheet
    expect(await screen.findByText('teacher')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Ouvrir les filtres/i }))

    // Switch to Pinyin → 中 mode inside the sheet
    fireEvent.click(await screen.findByRole('button', { name: 'Pinyin → 中' }))

    // Front should show pinyinTone, not the simplified character
    expect(await screen.findByText('lǎoshī')).toBeInTheDocument()
    expect(screen.queryByText('老师')).not.toBeInTheDocument()

    // After reveal, the simplified character and meaning are shown
    fireEvent.click(screen.getByRole('button', { name: /Révéler la réponse/i }))
    expect(screen.getByText('老师')).toBeInTheDocument()
    expect(screen.getByText('teacher')).toBeInTheDocument()
  })
})
