import axios from 'axios'

// Replaced at build time, see vite.config.ts.
declare const __API_URL__: string | undefined

const apiBaseUrl = typeof __API_URL__ === 'undefined' ? 'http://localhost:3000' : __API_URL__

export const api = axios.create({ baseURL: apiBaseUrl })

export const setAuthToken = (value: string | null) => {
  if (value) {
    localStorage.setItem('token', value)
    api.defaults.headers.common.Authorization = `Bearer ${value}`
  } else {
    localStorage.removeItem('token')
    delete api.defaults.headers.common.Authorization
  }
}

setAuthToken(localStorage.getItem('token'))

api.interceptors.response.use(undefined, (error: unknown) => {
  if (
    axios.isAxiosError(error) &&
    error.response?.status === 401 &&
    error.config?.headers.Authorization === `Bearer ${localStorage.getItem('token')}` &&
    !error.config.url?.startsWith('/auth/')
  ) {
    setAuthToken(null)
    window.location.assign('/login')
  }
  return Promise.reject(error)
})
