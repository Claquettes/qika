import { IsEnum, IsInt, IsString, Max, Min } from 'class-validator';
import type { Card } from './play-result.dto';
import type { BlackjackStatus } from '../blackjack/blackjack-session.store';

export class StartBlackjackDto {
  @IsInt()
  @Min(1)
  @Max(10000)
  betChips!: number;
}

export enum BlackjackAction {
  HIT = 'HIT',
  STAND = 'STAND',
}

export class BlackjackActionDto {
  @IsString()
  sessionId!: string;

  @IsEnum(BlackjackAction)
  action!: BlackjackAction;
}

export type BlackjackStateDto = {
  sessionId: string;
  status: BlackjackStatus;
  playerCards: Card[];
  /** During PLAYER_TURN, only the up-card is revealed; the second card is null. */
  dealerCards: (Card | null)[];
  playerTotal: number;
  /** Only set once the dealer has played. */
  dealerTotal?: number;
  pBust?: boolean;
  dBust?: boolean;
  pBJ?: boolean;
  multiplier?: number;
  dollarsWon?: number;
  chipsBalance: number;
  dollarsBalance: number;
};
