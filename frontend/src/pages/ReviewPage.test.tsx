import { fireEvent, screen } from '@testing-library/react';
import { ReviewPage } from './ReviewPage';
import { renderWithProviders } from '../test/renderWithProviders';

const getMock = jest.fn();
const postMock = jest.fn();
jest.mock('../services/api', () => ({
  api: { get: (...args: any[]) => getMock(...args), post: (...args: any[]) => postMock(...args) },
}));

describe('ReviewPage', () => {
  beforeEach(() => {
    getMock.mockResolvedValue({
      data: [{ id: 'w1', simplified: '老师', pinyinTone: 'lǎoshī', meaning: 'teacher' }],
    });
    postMock.mockResolvedValue({ data: { pointsAwarded: 5 } });
  });

  it('reveals answer and submits rating', async () => {
    renderWithProviders(<ReviewPage />);
    expect(await screen.findByText('teacher')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reveal' }));
    expect(screen.getByText(/lǎoshī/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'GOOD' }));
  });
});
