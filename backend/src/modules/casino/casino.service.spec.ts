import { Test } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { createRepositoryMock } from '../../test-utils/repository.mock';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { CasinoGame } from '../database/entities/enums';
import { User } from '../database/entities/user.entity';
import { CasinoService } from './casino.service';
import { BlackjackSessionStore } from './blackjack/blackjack-session.store';
import { BlackjackAction } from './dto/blackjack.dto';

describe('CasinoService', () => {
  const usersRepository = createRepositoryMock();
  const transactionsRepository = createRepositoryMock();
  let service: CasinoService;
  let blackjackSessions: BlackjackSessionStore;

  beforeEach(async () => {
    jest.resetAllMocks();
    blackjackSessions = new BlackjackSessionStore();
    const moduleRef = await Test.createTestingModule({
      providers: [
        CasinoService,
        { provide: getRepositoryToken(User), useValue: usersRepository },
        {
          provide: getRepositoryToken(CasinoTransaction),
          useValue: transactionsRepository,
        },
        { provide: BlackjackSessionStore, useValue: blackjackSessions },
      ],
    }).compile();
    service = moduleRef.get(CasinoService);
  });

  it('plays a game and updates balances', async () => {
    usersRepository.findOneByOrFail.mockResolvedValue({
      id: 'u1',
      chipsBalance: 100,
      dollarsBalance: 0,
    });
    usersRepository.save.mockResolvedValue({});
    transactionsRepository.create.mockImplementation((v: any) => v);
    transactionsRepository.save.mockResolvedValue({});

    const result = await service.play('u1', {
      game: CasinoGame.SLOTS,
      betChips: 10,
    });

    expect(result.chipsBalance).toBe(90);
    expect(usersRepository.save).toHaveBeenCalled();
  });

  it('refuses to play blackjack via /play (must use session endpoints)', async () => {
    usersRepository.findOneByOrFail.mockResolvedValue({
      id: 'u1',
      chipsBalance: 100,
      dollarsBalance: 0,
    });

    await expect(
      service.play('u1', { game: CasinoGame.BLACKJACK, betChips: 10 }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  describe('blackjack session flow', () => {
    beforeEach(() => {
      transactionsRepository.create.mockImplementation((v: any) => v);
      transactionsRepository.save.mockResolvedValue({});
    });

    it('starts a hand, deducts chips and lets the player hit then stand', async () => {
      const user: any = { id: 'u1', chipsBalance: 100, dollarsBalance: 0 };
      usersRepository.findOneByOrFail.mockResolvedValue(user);
      usersRepository.save.mockImplementation(async (u: any) => u);

      const started = await service.startBlackjack('u1', 25);
      expect(user.chipsBalance).toBe(75);
      // Dealer second card hidden during player turn.
      if (started.status === 'PLAYER_TURN') {
        expect(started.dealerCards[1]).toBeNull();
        expect(started.dealerCards[0]).not.toBeNull();
        expect(started.playerCards).toHaveLength(2);
      }

      if (started.status !== 'PLAYER_TURN') return; // immediate BJ — skip rest

      const afterHit = await service.actBlackjack(
        'u1',
        started.sessionId,
        BlackjackAction.HIT,
      );
      // Either still PLAYER_TURN (with one more card) or resolved if bust/21.
      expect(['PLAYER_TURN', 'RESOLVED']).toContain(afterHit.status);
      if (afterHit.status === 'PLAYER_TURN') {
        expect(afterHit.playerCards.length).toBeGreaterThan(2);

        const afterStand = await service.actBlackjack(
          'u1',
          started.sessionId,
          BlackjackAction.STAND,
        );
        expect(afterStand.status).toBe('RESOLVED');
        expect(afterStand.dealerCards.every((c) => c !== null)).toBe(true);
        expect(typeof afterStand.multiplier).toBe('number');
      }
    });

    it('rejects an action on an unknown session', async () => {
      usersRepository.findOneByOrFail.mockResolvedValue({
        id: 'u1',
        chipsBalance: 100,
        dollarsBalance: 0,
      });

      await expect(
        service.actBlackjack('u1', 'unknown', BlackjackAction.HIT),
      ).rejects.toThrow();
    });

    it('rejects starting a hand with insufficient chips', async () => {
      usersRepository.findOneByOrFail.mockResolvedValue({
        id: 'u1',
        chipsBalance: 5,
        dollarsBalance: 0,
      });

      await expect(service.startBlackjack('u1', 25)).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });
  });

  it('returns pointsTotal in the wallet payload', async () => {
    usersRepository.findOneByOrFail.mockResolvedValue({
      id: 'u1',
      chipsBalance: 12,
      dollarsBalance: 3.5,
      pointsTotal: 420,
    });

    const wallet = await service.getWallet('u1');
    expect(wallet).toEqual({
      chipsBalance: 12,
      dollarsBalance: 3.5,
      pointsTotal: 420,
    });
  });
});
