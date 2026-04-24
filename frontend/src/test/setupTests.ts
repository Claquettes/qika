import '@testing-library/jest-dom';
import 'whatwg-fetch';
import { TextDecoder, TextEncoder } from 'util';

Object.assign(global, { TextEncoder, TextDecoder });

class MockSpeechSynthesisUtterance {
  text: string;
  lang = '';

  constructor(text: string) {
    this.text = text;
  }
}

(global as any).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance;
