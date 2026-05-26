import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { CasinoGame, CasinoTransactionType } from '../database/entities/enums';
import { User } from '../database/entities/user.entity';
import { PlayGameDto } from './dto/casino.dto';
import {
  BlackjackAction,
  type BlackjackStateDto,
} from './dto/blackjack.dto';
import {
  BlackjackSessionStore,
  type BlackjackSession,
} from './blackjack/blackjack-session.store';
import type {
  BlackjackResultPayload,
  Card,
  PlayResultDto,
  PlinkoResultPayload,
  RouletteResultPayload,
  SlotsResultPayload,
} from './dto/play-result.dto';

const SUITS = ['♠', '♥', '♦', '♣'];
const VALUES = [
  'A',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
];
const REDS = [
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
];
const PLINKO_ROWS = 6;
const PLINKO_MULTS = [5, 2, 0.5, 0, 0.5, 2, 5];
const SLOT_SYMBOLS = ['龙', '金', '🏮', '竹', '鱼'];

function shuffledDeck(): Card[] {
  const deck = SUITS.flatMap((s) => VALUES.map((v) => ({ s, v })));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function cardValue(v: string): number {
  if (v === 'A') return 11;
  if (['J', 'Q', 'K'].includes(v)) return 10;
  return parseInt(v, 10);
}

function handTotal(cards: Card[]): number {
  let total = cards.reduce((s, c) => s + cardValue(c.v), 0);
  let aces = cards.filter((c) => c.v === 'A').length;
  while (total > 21 && aces > 0) {
    total -= 10;
    aces--;
  }
  return total;
}

@Injectable()
export class CasinoService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(CasinoTransaction)
    private readonly transactionsRepository: Repository<CasinoTransaction>,
    private readonly blackjackSessions: BlackjackSessionStore,
  ) {}

  async getWallet(userId: string) {
    const user = await this.usersRepository.findOneByOrFail({ id: userId });
    return {
      chipsBalance: user.chipsBalance,
      dollarsBalance: user.dollarsBalance,
      pointsTotal: user.pointsTotal,
    };
  }

  async getRecentTransactions(userId: string) {
    return this.transactionsRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      take: 20,
    });
  }

  async play(userId: string, dto: PlayGameDto): Promise<PlayResultDto> {
    if (dto.game === CasinoGame.BLACKJACK) {
      throw new BadRequestException(
        'Blackjack uses /casino/blackjack/start and /casino/blackjack/action',
      );
    }

    const user = await this.usersRepository.findOneByOrFail({ id: userId });
    if (user.chipsBalance < dto.betChips) {
      throw new BadRequestException('Not enough chips');
    }

    const result = this.resolveGame(dto);
    const dollarsWon = Number((dto.betChips * result.multiplier).toFixed(2));

    user.chipsBalance -= dto.betChips;
    user.dollarsBalance = Number((user.dollarsBalance + dollarsWon).toFixed(2));
    await this.usersRepository.save(user);

    await this.transactionsRepository.save([
      this.transactionsRepository.create({
        userId,
        type: CasinoTransactionType.CHIPS_BET,
        game: dto.game,
        chipsAmount: -dto.betChips,
        dollarsAmount: 0,
        metadata: result.metadata,
      }),
      this.transactionsRepository.create({
        userId,
        type: CasinoTransactionType.DOLLARS_WON,
        game: dto.game,
        chipsAmount: 0,
        dollarsAmount: dollarsWon,
        metadata: result.metadata,
      }),
    ]);

    return {
      ...result.metadata,
      multiplier: result.multiplier,
      dollarsWon,
      chipsBalance: user.chipsBalance,
      dollarsBalance: user.dollarsBalance,
    } as PlayResultDto;
  }

  async startBlackjack(
    userId: string,
    betChips: number,
  ): Promise<BlackjackStateDto> {
    const user = await this.usersRepository.findOneByOrFail({ id: userId });
    if (user.chipsBalance < betChips) {
      throw new BadRequestException('Not enough chips');
    }

    user.chipsBalance -= betChips;
    await this.usersRepository.save(user);
    await this.transactionsRepository.save(
      this.transactionsRepository.create({
        userId,
        type: CasinoTransactionType.CHIPS_BET,
        game: CasinoGame.BLACKJACK,
        chipsAmount: -betChips,
        dollarsAmount: 0,
        metadata: { phase: 'start' },
      }),
    );

    const deck = shuffledDeck();
    let cursor = 0;
    const playerCards: Card[] = [deck[cursor++], deck[cursor++]];
    const dealerCards: Card[] = [deck[cursor++], deck[cursor++]];

    const playerTotal = handTotal(playerCards);
    const isBJ = playerTotal === 21;
    const status: BlackjackSession['status'] = isBJ ? 'PLAYER_BJ' : 'PLAYER_TURN';

    const session: BlackjackSession = {
      id: randomUUID(),
      userId,
      betChips,
      deck,
      cursor,
      playerCards,
      dealerCards,
      status,
      createdAt: Date.now(),
    };
    this.blackjackSessions.create(session);

    if (isBJ) {
      // Auto-resolve immediate blackjack.
      return this.resolveBlackjack(session, user);
    }

    return {
      sessionId: session.id,
      status,
      playerCards,
      dealerCards: [dealerCards[0], null],
      playerTotal,
      chipsBalance: user.chipsBalance,
      dollarsBalance: user.dollarsBalance,
    };
  }

  async actBlackjack(
    userId: string,
    sessionId: string,
    action: BlackjackAction,
  ): Promise<BlackjackStateDto> {
    const session = this.blackjackSessions.get(sessionId);
    if (!session || session.userId !== userId) {
      throw new NotFoundException('Blackjack session not found');
    }
    if (session.status !== 'PLAYER_TURN') {
      throw new BadRequestException('Session is not awaiting player action');
    }

    if (action === BlackjackAction.HIT) {
      session.playerCards.push(session.deck[session.cursor++]);
      const total = handTotal(session.playerCards);
      if (total > 21) {
        session.status = 'PLAYER_BUST';
      } else if (total === 21) {
        session.status = 'PLAYER_STAND';
      }
    } else {
      session.status = 'PLAYER_STAND';
    }

    if (session.status === 'PLAYER_TURN') {
      const bal = await this.balances(userId);
      return {
        sessionId: session.id,
        status: session.status,
        playerCards: session.playerCards,
        dealerCards: [session.dealerCards[0], null],
        playerTotal: handTotal(session.playerCards),
        chipsBalance: bal.chipsBalance,
        dollarsBalance: bal.dollarsBalance,
      };
    }

    const user = await this.usersRepository.findOneByOrFail({ id: userId });
    return this.resolveBlackjack(session, user);
  }

  private async balances(userId: string) {
    const u = await this.usersRepository.findOneByOrFail({ id: userId });
    return { chipsBalance: u.chipsBalance, dollarsBalance: u.dollarsBalance };
  }

  private async resolveBlackjack(
    session: BlackjackSession,
    user: User,
  ): Promise<BlackjackStateDto> {
    // Dealer draws to 17 unless the player has already busted.
    const playerBusted = session.status === 'PLAYER_BUST';
    if (!playerBusted) {
      while (handTotal(session.dealerCards) < 17) {
        session.dealerCards.push(session.deck[session.cursor++]);
      }
    }
    const pTotal = handTotal(session.playerCards);
    const dTotal = handTotal(session.dealerCards);
    const pBust = pTotal > 21;
    const dBust = dTotal > 21 && !pBust;
    const pBJ =
      session.status === 'PLAYER_BJ' ||
      (session.playerCards.length === 2 && pTotal === 21);

    let multiplier: number;
    if (pBust) multiplier = 0;
    else if (pBJ && dTotal !== 21) multiplier = 2.5;
    else if (dBust || pTotal > dTotal) multiplier = 2;
    else if (pTotal === dTotal) multiplier = 1;
    else multiplier = 0;

    const dollarsWon = Number((session.betChips * multiplier).toFixed(2));
    user.dollarsBalance = Number((user.dollarsBalance + dollarsWon).toFixed(2));
    await this.usersRepository.save(user);

    await this.transactionsRepository.save(
      this.transactionsRepository.create({
        userId: user.id,
        type: CasinoTransactionType.DOLLARS_WON,
        game: CasinoGame.BLACKJACK,
        chipsAmount: 0,
        dollarsAmount: dollarsWon,
        metadata: {
          playerCards: session.playerCards,
          dealerCards: session.dealerCards,
          playerTotal: pTotal,
          dealerTotal: dTotal,
          pBust,
          dBust,
          pBJ,
        },
      }),
    );

    session.status = 'RESOLVED';
    this.blackjackSessions.delete(session.id);

    return {
      sessionId: session.id,
      status: 'RESOLVED',
      playerCards: session.playerCards,
      dealerCards: session.dealerCards,
      playerTotal: pTotal,
      dealerTotal: dTotal,
      pBust,
      dBust,
      pBJ,
      multiplier,
      dollarsWon,
      chipsBalance: user.chipsBalance,
      dollarsBalance: user.dollarsBalance,
    };
  }

  private resolveGame(dto: PlayGameDto): {
    multiplier: number;
    metadata:
      | RouletteResultPayload
      | BlackjackResultPayload
      | PlinkoResultPayload
      | SlotsResultPayload;
  } {
    switch (dto.game) {
      case CasinoGame.ROULETTE: {
        const number = Math.floor(Math.random() * 37);
        const color =
          number === 0 ? 'green' : REDS.includes(number) ? 'red' : 'black';
        const sel = (dto.selection ?? 'rouge').toLowerCase().trim();
        const numSel = parseInt(sel, 10);
        let multiplier = 0;
        if (!isNaN(numSel) && numSel >= 0 && numSel <= 36) {
          multiplier = numSel === number ? 36 : 0;
        } else if (sel === 'rouge' || sel === 'red') {
          multiplier = color === 'red' ? 2 : 0;
        } else if (sel === 'noir' || sel === 'black') {
          multiplier = color === 'black' ? 2 : 0;
        } else if (sel === 'pair' || sel === 'even') {
          multiplier = number !== 0 && number % 2 === 0 ? 2 : 0;
        } else if (sel === 'impair' || sel === 'odd') {
          multiplier = number % 2 === 1 ? 2 : 0;
        } else if (sel === '1-18') {
          multiplier = number >= 1 && number <= 18 ? 2 : 0;
        } else if (sel === '19-36') {
          multiplier = number >= 19 && number <= 36 ? 2 : 0;
        } else {
          multiplier = color === 'red' ? 2 : 0;
        }
        return { multiplier, metadata: { number, color, selection: sel } };
      }

      case CasinoGame.PLINKO: {
        const path = Array.from({ length: PLINKO_ROWS }, () =>
          Math.random() < 0.5 ? 'L' : 'R',
        );
        const slot = path.filter((x) => x === 'R').length;
        const multiplier = PLINKO_MULTS[slot] ?? 0;
        return { multiplier, metadata: { path, slot } };
      }

      case CasinoGame.SLOTS:
      default: {
        const roll = Array.from(
          { length: 3 },
          () => SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)],
        );
        const unique = new Set(roll).size;
        const multiplier = unique === 1 ? 5 : unique === 2 ? 1.5 : 0;
        return { multiplier, metadata: { roll } };
      }
    }
  }
}
