import { Injectable, ServiceUnavailableException } from '@nestjs/common';

/** Asks the `voice` container, which only this API can reach. */
@Injectable()
export class SpeechService {
  async speak(text: string): Promise<Uint8Array> {
    const url = process.env.VOICE_URL;
    if (!url) throw new ServiceUnavailableException();
    try {
      const response = await fetch(url, {
        method: 'POST',
        body: text,
        // A long sentence takes several seconds, and may wait behind others.
        signal: AbortSignal.timeout(55_000),
      });
      if (!response.ok) throw new Error(String(response.status));
      return new Uint8Array(await response.arrayBuffer());
    } catch {
      throw new ServiceUnavailableException();
    }
  }
}
