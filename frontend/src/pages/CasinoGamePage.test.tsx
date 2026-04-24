import { fireEvent, screen } from '@testing-library/react'
import { CasinoGamePage } from './CasinoGamePage'
import { renderWithProviders } from '../test/renderWithProviders'

const postMock = jest.fn()
jest.mock('../services/api', () => ({
  api: { post: (...args: any[]) => postMock(...args) },
}))

describe('CasinoGamePage', () => {
  beforeEach(() => {
    postMock.mockResolvedValue({
      data: { dollarsWon: 5, chipsBalance: 90, dollarsBalance: 12.5 },
    })
  })

  it('plays game and shows balances', async () => {
    renderWithProviders(<CasinoGamePage game="SLOTS" />)
    fireEvent.click(screen.getByRole('button', { name: 'Play' }))
    expect(await screen.findByText(/Dollars won: 5/)).toBeInTheDocument()
  })
})
