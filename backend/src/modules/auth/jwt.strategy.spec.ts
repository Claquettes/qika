import { UnauthorizedException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from '../database/entities/user.entity';
import { JwtStrategy } from './jwt.strategy';

describe('JwtStrategy', () => {
  const existsBy = jest.fn();
  const payload = { sub: 'u1', email: 'user@example.com' };
  let strategy: JwtStrategy;

  beforeAll(() => {
    process.env.JWT_SECRET = 'test-secret';
    strategy = new JwtStrategy({ existsBy } as unknown as Repository<User>);
  });

  it('accepts the token of an existing account', async () => {
    existsBy.mockResolvedValue(true);
    await expect(strategy.validate(payload)).resolves.toEqual(payload);
  });

  it('@nr refuses the token of a deleted account', async () => {
    existsBy.mockResolvedValue(false);
    await expect(strategy.validate(payload)).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
