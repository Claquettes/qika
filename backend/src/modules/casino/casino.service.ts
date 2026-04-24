import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import {
  CasinoGame,
  CasinoTransactionType,
} from '../database/entities/enums';
import { User } from '../database/entities/user.entity';
import { PlayGameDto } from './dto/casino.dto';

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

  async play(userId: string, dto: PlayGameDto) {
    const user = await this.usersRepository.findOneByOrFail({ id: userId });
    if (user.chipsBalance < dto.betChips) {
      throw new BadRequestException('Not enough chips');
    }

    const result = this.resolveGame(dto);
    const dollarsWon = dto.betChips * result.multiplier;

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
      ...result,
      dollarsWon,
      chipsBalance: user.chipsBalance,
      dollarsBalance: user.dollarsBalance,
    };
  }

  private resolveGame(dto: PlayGameDto): {
    multiplier: number;
    metadata: Record<string, unknown>;
  } {
    switch (dto.game) {
      case CasinoGame.ROULETTE: {
        const number = Math.floor(Math.random() * 37);
        const color = number === 0 ? 'green' : number % 2 === 0 ? 'black' : 'red';
        const selectedColor = dto.selection ?? 'red';
        const multiplier = selectedColor === color ? 2 : 0;
        return { multiplier, metadata: { number, color, selectedColor } };
      }
      case CasinoGame.BLACKJACK: {
        const player = 16 + Math.floor(Math.random() * 8);
        const dealer = 16 + Math.floor(Math.random() * 8);
        const playerBust = player > 21;
        const dealerBust = dealer > 21;
        const multiplier = playerBust
          ? 0
          : dealerBust || player > dealer
            ? 2
            : player === dealer
              ? 1
              : 0;
        return { multiplier, metadata: { player, dealer } };
      }
      case CasinoGame.PLINKO: {
        const outcomes = [0, 0.5, 1, 2, 5];
        const multiplier = outcomes[Math.floor(Math.random() * outcomes.length)];
        return { multiplier, metadata: { slot: multiplier } };
      }
      case CasinoGame.SLOTS:
      default: {
        const symbols = ['dragon', 'lantern', 'coin', 'bamboo'];
        const roll = Array.from({ length: 3 }, () => symbols[Math.floor(Math.random() * symbols.length)]);
        const unique = new Set(roll).size;
        const multiplier = unique === 1 ? 5 : unique === 2 ? 1.5 : 0;
        return { multiplier, metadata: { roll } };
      }
    }
  }
}
