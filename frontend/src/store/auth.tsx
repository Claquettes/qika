import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { api, setAuthToken } from '../services/api'

type User = { id: string; email: string }
type AuthContextType = {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const value = useMemo(
    () => ({
      user,
      async login(email: string, password: string) {
        const { data } = await api.post('/auth/login', { email, password })
        setAuthToken(data.accessToken)
        setUser(data.user)
      },
      logout() {
        setAuthToken(null)
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('Auth provider missing')
  }
  return ctx
}
