import '@testing-library/jest-dom';
import 'whatwg-fetch';

if (!(globalThis as any).TextEncoder) {
  class MockTextEncoder {
    encode(input?: string) {
      return new Uint8Array((input ?? '').split('').map((char) => char.charCodeAt(0)));
    }
  }
  ;(globalThis as any).TextEncoder = MockTextEncoder
}

if (!(globalThis as any).TextDecoder) {
  class MockTextDecoder {
    decode() {
      return ''
    }
  }
  ;(globalThis as any).TextDecoder = MockTextDecoder
}

class MockSpeechSynthesisUtterance {
  text: string;
  lang = '';

  constructor(text: string) {
    this.text = text;
  }
}

(globalThis as any).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance;

if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

// jsdom implements neither modal dialogs nor scrolling.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
HTMLDialogElement.prototype.close = function () {
  this.open = false
}
HTMLElement.prototype.showPopover = () => {}
HTMLElement.prototype.hidePopover = () => {}
// Like recent browsers, return a promise.
window.scrollTo = (() => Promise.resolve()) as unknown as typeof window.scrollTo
