import { fireEvent, screen } from '@testing-library/react';
import { DictionaryPage } from './DictionaryPage';
import { renderWithProviders } from '../test/renderWithProviders';

const getMock = jest.fn();
jest.mock('../services/api', () => ({
  api: { get: (...args: any[]) => getMock(...args) },
}));

describe('DictionaryPage', () => {
  beforeEach(() => {
    getMock.mockResolvedValue({
      data: [{ id: 'w1', simplified: '老师', pinyinTone: 'lǎoshī', meaning: 'teacher' }],
    });
  });

  it('renders vocabulary list and supports search click', async () => {
    renderWithProviders(<DictionaryPage />);
    expect(await screen.findByText(/老师/)).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText('Search...'), {
      target: { value: 'laoshi' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(await screen.findByText(/teacher/)).toBeInTheDocument();
  });
});
