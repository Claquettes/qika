import { getJwtSecret } from './config';

describe('getJwtSecret', () => {
  const env = process.env;
  afterEach(() => {
    process.env = env;
  });

  it('@nr refuses to run without a signing secret', () => {
    process.env = { ...env, JWT_SECRET: '' };
    expect(getJwtSecret).toThrow('required');
  });

  it.each(['dev-secret', 'short', 'change-me-change-me-change-me-change-me'])(
    '@nr refuses the public or short secret %s in production',
    (secret) => {
      process.env = { ...env, NODE_ENV: 'production', JWT_SECRET: secret };
      expect(getJwtSecret).toThrow('random value');
    },
  );

  it('accepts a long random secret in production', () => {
    const secret = 'a3f1'.repeat(16);
    process.env = { ...env, NODE_ENV: 'production', JWT_SECRET: secret };
    expect(getJwtSecret()).toBe(secret);
  });
});
