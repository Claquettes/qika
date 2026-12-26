import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { hash } from 'bcryptjs';
import { Category } from '../database/entities/category.entity';
import { User } from '../database/entities/user.entity';
import { createRepositoryMock } from '../../test-utils/repository.mock';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const usersRepository = createRepositoryMock();
  const jwtService = { signAsync: jest.fn() };
  let service: AuthService;

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: usersRepository },
        { provide: getRepositoryToken(Category), useValue: createRepositoryMock() },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();
    service = moduleRef.get(AuthService);
  });

  it('returns JWT on valid credentials', async () => {
    const passwordHash = await hash('password123', 10);
    usersRepository.findOne.mockResolvedValue({
      id: 'u1',
      email: 'user@example.com',
      passwordHash,
      pointsTotal: 0,
      streakCurrent: 0,
      streakBest: 0,
    });
    jwtService.signAsync.mockResolvedValue('jwt-token');

    const result = await service.login('user@example.com', 'password123');

    expect(result.accessToken).toBe('jwt-token');
    expect(result.user.email).toBe('user@example.com');
  });

  it('rejects wrong password', async () => {
    const passwordHash = await hash('password123', 10);
    usersRepository.findOne.mockResolvedValue({ email: 'user@example.com', passwordHash });

    await expect(service.login('user@example.com', 'bad-pass')).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('handles missing user', async () => {
    usersRepository.findOne.mockResolvedValue(null);
    await expect(service.login('missing@example.com', 'password123')).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });
});
