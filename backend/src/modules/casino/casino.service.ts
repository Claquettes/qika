import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { CasinoGame, CasinoTransactionType } from '../database/entities/enums';
import { User } from '../database/entities/user.entity';
import { PlayGameDto } from './dto/casino.dto';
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
  ) {}

  async getWallet(userId: string) {
    const user = await this.usersRepository.findOneByOrFail({ id: userId });
    return {
      chipsBalance: user.chipsBalance,
      dollarsBalance: user.dollarsBalance,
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

      case CasinoGame.BLACKJACK: {
        const deck = shuffledDeck();
        let idx = 0;
        const playerCards: Card[] = [deck[idx++], deck[idx++]];
        const dealerCards: Card[] = [deck[idx++], deck[idx++]];
        while (handTotal(dealerCards) < 17) dealerCards.push(deck[idx++]);
        const pTotal = handTotal(playerCards);
        const dTotal = handTotal(dealerCards);
        const pBust = pTotal > 21;
        const dBust = dTotal > 21;
        const pBJ = playerCards.length === 2 && pTotal === 21;
        let multiplier: number;
        if (pBust) multiplier = 0;
        else if (pBJ && dTotal !== 21) multiplier = 2.5;
        else if (dBust || pTotal > dTotal) multiplier = 2;
        else if (pTotal === dTotal) multiplier = 1;
        else multiplier = 0;
        return {
          multiplier,
          metadata: {
            playerCards,
            dealerCards,
            playerTotal: pTotal,
            dealerTotal: dTotal,
            pBust,
            dBust,
            pBJ,
          },
        };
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
