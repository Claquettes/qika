import { setAuthToken } from './api';

describe('api token helper', () => {
  it('attaches and removes JWT token in storage', () => {
    setAuthToken('abc');
    expect(localStorage.getItem('token')).toBe('abc');
    setAuthToken(null);
    expect(localStorage.getItem('token')).toBeNull();
  });
});
