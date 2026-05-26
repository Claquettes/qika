import { Injectable } from '@nestjs/common';
import type { Card } from '../dto/play-result.dto';

export type BlackjackStatus =
  | 'PLAYER_TURN'
  | 'PLAYER_BUST'
  | 'PLAYER_STAND'
  | 'PLAYER_BJ'
  | 'RESOLVED';

export type BlackjackSession = {
  id: string;
  userId: string;
  betChips: number;
  deck: Card[];
  cursor: number;
  playerCards: Card[];
  dealerCards: Card[];
  status: BlackjackStatus;
  createdAt: number;
};

const SESSION_TTL_MS = 30 * 60 * 1000;

// Sessions are stored in process memory. This means:
// - All active sessions are lost on backend restart (player loses their bet).
// - Horizontal scaling (multiple instances) will break session continuity.
// For production with more than one instance, replace with a shared store (e.g. Redis).
@Injectable()
export class BlackjackSessionStore {
  private readonly sessions = new Map<string, BlackjackSession>();

  create(session: BlackjackSession): void {
    this.pruneExpired();
    this.sessions.set(session.id, session);
  }

  get(id: string): BlackjackSession | undefined {
    const s = this.sessions.get(id);
    if (!s) return undefined;
    if (Date.now() - s.createdAt > SESSION_TTL_MS) {
      this.sessions.delete(id);
      return undefined;
    }
    return s;
  }

  delete(id: string): void {
    this.sessions.delete(id);
  }

  private pruneExpired(): void {
    const now = Date.now();
    for (const [id, s] of this.sessions) {
      if (now - s.createdAt > SESSION_TTL_MS) this.sessions.delete(id);
    }
  }
}
