import { fireEvent, render, screen } from '@testing-library/react';
import { PronunciationButton } from './PronunciationButton';

describe('PronunciationButton', () => {
  it('calls speechSynthesis with zh-CN locale', () => {
    const speak = jest.fn();
    Object.defineProperty(window, 'speechSynthesis', {
      value: { speak },
      configurable: true,
    });

    render(<PronunciationButton text="老师" />);
    fireEvent.click(screen.getByRole('button', { name: 'Speak' }));
    expect(speak).toHaveBeenCalledTimes(1);
    expect((speak.mock.calls[0][0] as SpeechSynthesisUtterance).lang).toBe('zh-CN');
  });
});
