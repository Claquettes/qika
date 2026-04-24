import axios from 'axios'

const token = localStorage.getItem('token')
const apiBaseUrl =
  (globalThis as any)?.__TEST_API_URL__ ??
  (globalThis as any)?.__APP_API_URL__ ??
  'http://localhost:3000'

export const api = axios.create({
  baseURL: apiBaseUrl,
  headers: token ? { Authorization: `Bearer ${token}` } : undefined,
})

export const setAuthToken = (value: string | null) => {
  if (value) {
    localStorage.setItem('token', value)
    api.defaults.headers.common.Authorization = `Bearer ${value}`
  } else {
    localStorage.removeItem('token')
    delete api.defaults.headers.common.Authorization
  }
}
