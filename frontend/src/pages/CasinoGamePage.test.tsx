import { fireEvent, screen } from '@testing-library/react'
import { CasinoGamePage } from './CasinoGamePage'
import { renderWithProviders } from '../test/renderWithProviders'

const getMock = jest.fn()
const postMock = jest.fn()
jest.mock('../services/api', () => ({
  api: {
    get: (...args: unknown[]) => getMock(...args),
    post: (...args: unknown[]) => postMock(...args),
  },
}))

describe('CasinoGamePage', () => {
  beforeEach(() => {
    getMock.mockResolvedValue({ data: { chipsBalance: 100, dollarsBalance: 10 } })
    postMock.mockResolvedValue({
      data: {
        roll: ['龙', '金', '竹'],
        multiplier: 1.5,
        dollarsWon: 5,
        chipsBalance: 90,
        dollarsBalance: 12.5,
      },
    })
  })

  it(
    'plays game and shows balances',
    async () => {
      renderWithProviders(<CasinoGamePage game="SLOTS" />)
      fireEvent.click(screen.getByRole('button', { name: /Lancer/i }))
      expect(await screen.findByText(/\+\$5\.00/, {}, { timeout: 8000 })).toBeInTheDocument()
    },
    12_000,
  )
})
