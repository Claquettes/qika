import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../database/entities/user.entity';
import { createRepositoryMock } from '../../test-utils/repository.mock';
import { UsersService } from './users.service';

describe('UsersService', () => {
  const usersRepository = createRepositoryMock();
  let service: UsersService;

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: usersRepository },
      ],
    }).compile();
    service = moduleRef.get(UsersService);
  });

  it('returns public user shape without password', async () => {
    usersRepository.findOneByOrFail.mockResolvedValue({
      id: 'u1',
      email: 'user@example.com',
      passwordHash: 'secret',
      pointsTotal: 10,
      streakCurrent: 2,
      streakBest: 3,
    });

    const user = await service.getMe('u1');
    expect(user).toEqual({
      id: 'u1',
      email: 'user@example.com',
      firstName: null,
      pointsTotal: 10,
      streakCurrent: 2,
      streakBest: 3,
    });
    expect((user as any).passwordHash).toBeUndefined();
  });
});
