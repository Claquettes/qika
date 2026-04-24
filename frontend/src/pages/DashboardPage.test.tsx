import { screen } from '@testing-library/react'
import { DashboardPage } from './DashboardPage'
import { renderWithProviders } from '../test/renderWithProviders'

const getMock = jest.fn()
jest.mock('../services/api', () => ({
  api: { get: (...args: unknown[]) => getMock(...args) },
}))

describe('DashboardPage', () => {
  beforeEach(() => {
    getMock.mockImplementation((url: string) => {
      if (url === '/stats/overview') {
        return Promise.resolve({
          data: {
            dailyPoints: 10,
            reviewedCardsToday: 2,
            correctAnswersToday: 2,
            weeklyReviewCount: 14,
            weeklyCorrectCount: 12,
            weeklyAccuracy: 86,
            chipsNet: 40,
            dollarsNet: 5,
          },
        })
      }
      return Promise.resolve({
        data: {
          totalWordsUnlocked: 10,
          wordsDueToday: 3,
          totalPoints: 50,
          chipsBalance: 100,
          dollarsBalance: 12,
          currentStreak: 2,
          bestStreak: 4,
          hardestWords: [],
          recentReviewActivity: [],
          accuracyByMode: [{ mode: 'FRENCH_TO_CHINESE', total: 10, correct: 8, accuracy: 80 }],
        },
      })
    })
  })

  it('renders key stats', async () => {
    renderWithProviders(<DashboardPage />)
    expect(await screen.findByText('À réviser')).toBeInTheDocument()
    expect(screen.getByText('Série')).toBeInTheDocument()
    expect(screen.getByText('Précision ∅')).toBeInTheDocument()
  })
})
