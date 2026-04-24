import { ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';

describe('JwtStrategy', () => {
  it('accepts valid payload in validate', () => {
    const strategy = new JwtStrategy(
      new ConfigService({ JWT_SECRET: 'test-secret' }),
    );
    const payload = { sub: 'u1', email: 'user@example.com' };
    expect(strategy.validate(payload)).toEqual(payload);
  });
});
