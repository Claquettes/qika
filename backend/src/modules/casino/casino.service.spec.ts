import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { createRepositoryMock } from '../../test-utils/repository.mock';
import { CasinoTransaction } from '../database/entities/casino-transaction.entity';
import { CasinoGame } from '../database/entities/enums';
import { User } from '../database/entities/user.entity';
import { CasinoService } from './casino.service';

describe('CasinoService', () => {
  const usersRepository = createRepositoryMock();
  const transactionsRepository = createRepositoryMock();
  let service: CasinoService;

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        CasinoService,
        { provide: getRepositoryToken(User), useValue: usersRepository },
        {
          provide: getRepositoryToken(CasinoTransaction),
          useValue: transactionsRepository,
        },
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
});
