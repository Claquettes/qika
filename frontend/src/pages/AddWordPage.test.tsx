import { fireEvent, screen, waitFor } from '@testing-library/react';
import { AddWordPage } from './AddWordPage';
import { renderWithProviders } from '../test/renderWithProviders';

const getMock = jest.fn();
const postMock = jest.fn();
jest.mock('../services/api', () => ({
  api: { get: (...args: any[]) => getMock(...args), post: (...args: any[]) => postMock(...args) },
}));

const navigateMock = jest.fn();
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return { ...actual, useNavigate: () => navigateMock };
});

describe('AddWordPage', () => {
  beforeEach(() => {
    navigateMock.mockReset();
    getMock.mockReset();
    postMock.mockReset();
    getMock
      .mockResolvedValueOnce({ data: [{ id: 'c1', name: 'People' }] })
      .mockResolvedValueOnce({
        data: [
          {
            simplified: '老师',
            pinyinTone: 'lǎoshī',
            pinyinPlain: 'laoshi',
            meaning: 'teacher',
          },
        ],
      });
    postMock.mockResolvedValue({ data: { id: 'w1' } });
  });

  it('loads suggestions and submits', async () => {
    renderWithProviders(<AddWordPage />);
    await screen.findByText('Select category')
    fireEvent.change(
      screen.getByPlaceholderText(/Type French, Chinese, or plain pinyin/i),
      { target: { value: 'laoshi' } },
    );
    fireEvent.click(screen.getByRole('button', { name: 'Suggest' }));
    expect(await screen.findByText(/老师 - lǎoshī - teacher/)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/老师 - lǎoshī - teacher/));
    fireEvent.click(screen.getByRole('button', { name: /save word/i }));
    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/dictionary'));
  });
});
