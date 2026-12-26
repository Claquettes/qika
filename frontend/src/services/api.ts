import axios from 'axios'

const apiBaseUrl =
  (globalThis as any)?.__TEST_API_URL__ ??
  (globalThis as any)?.__APP_API_URL__ ??
  'http://localhost:3000'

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
