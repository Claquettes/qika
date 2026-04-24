import { screen } from '@testing-library/react';
import { DashboardPage } from './DashboardPage';
import { renderWithProviders } from '../test/renderWithProviders';

const getMock = jest.fn();
jest.mock('../services/api', () => ({
  api: { get: (...args: any[]) => getMock(...args) },
}));

describe('DashboardPage', () => {
  beforeEach(() => {
    getMock.mockResolvedValue({
      data: {
        totalWordsUnlocked: 10,
        wordsDueToday: 3,
        totalPoints: 50,
        currentStreak: 2,
        bestStreak: 4,
      },
    });
  });

  it('renders key stats', async () => {
    renderWithProviders(<DashboardPage />);
    expect(await screen.findByText('Words Unlocked')).toBeInTheDocument();
    expect(screen.getByText('Words Due')).toBeInTheDocument();
    expect(screen.getByText('Total Points')).toBeInTheDocument();
    expect(screen.getByText('Current Streak')).toBeInTheDocument();
  });
});
