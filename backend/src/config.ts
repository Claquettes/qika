const MIN_SECRET_LENGTH = 32;

export const isProduction = () => process.env.NODE_ENV === 'production';

/**
 * Never falls back to a known value: anyone could sign in as anyone with it.
 * A short or obviously public secret is refused where it matters, in production.
 */
export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET ?? '';
  if (!secret) {
    throw new Error('JWT_SECRET is required');
  }
  if (
    isProduction() &&
    (secret.length < MIN_SECRET_LENGTH || /secret|change|example/i.test(secret))
  ) {
    throw new Error(
      `JWT_SECRET must be a random value of at least ${MIN_SECRET_LENGTH} characters`,
    );
  }
  return secret;
}
