import { AxiosError } from 'axios'
import type { AxiosAdapter, AxiosResponse } from 'axios'
import { api, setAuthToken } from './api'

describe('api token helper', () => {
  afterEach(() => setAuthToken(null))

  it('attaches and removes JWT token in storage', () => {
    setAuthToken('abc')
    expect(localStorage.getItem('token')).toBe('abc')
    setAuthToken(null)
    expect(localStorage.getItem('token')).toBeNull()
  })

  it('@nr stops sending the token found at page load once the user has changed', async () => {
    localStorage.setItem('token', 'first-user')
    await jest.isolateModulesAsync(async () => {
      const fresh = await import('./api')
      const adapter = jest.fn<ReturnType<AxiosAdapter>, Parameters<AxiosAdapter>>(
        async (config) => ({ data: null, status: 200, statusText: 'OK', headers: {}, config }),
      )
      fresh.api.defaults.adapter = adapter
      const sentToken = (call: number) => adapter.mock.calls[call][0].headers.Authorization

      await fresh.api.get('/users/me')
      expect(sentToken(0)).toBe('Bearer first-user')

      fresh.setAuthToken(null)
      await fresh.api.get('/users/me')
      expect(sentToken(1)).toBeUndefined()

      fresh.setAuthToken('second-user')
      await fresh.api.get('/users/me')
      expect(sentToken(2)).toBe('Bearer second-user')
    })
  })

  it('@nr drops the session when the current token is refused, not when an old one is', async () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {})
    let refuse = () => {}
    api.defaults.adapter = (config) =>
      new Promise((_resolve, reject) => {
        refuse = () =>
          reject(
            new AxiosError('401', undefined, config, undefined, { status: 401 } as AxiosResponse),
          )
      })
    const flush = () => new Promise((resolve) => setTimeout(resolve, 0))

    setAuthToken('old')
    const oldRequest = api.get('/users/me').catch(() => 'refused')
    await flush()
    setAuthToken('new')
    refuse()
    expect(await oldRequest).toBe('refused')
    expect(localStorage.getItem('token')).toBe('new')

    const currentRequest = api.get('/users/me').catch(() => 'refused')
    await flush()
    refuse()
    expect(await currentRequest).toBe('refused')
    expect(localStorage.getItem('token')).toBeNull()
    consoleError.mockRestore()
  })

  it('keeps the base URL configured', () => {
    expect(api.defaults.baseURL).toBe('http://localhost:3000')
  })
})
