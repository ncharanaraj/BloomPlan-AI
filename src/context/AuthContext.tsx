import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { type AuthUser, saveUser, loadUser, clearUser } from '@/lib/auth-store'

interface AuthContextValue {
  user: AuthUser | null
  isLoading: boolean
  login: (name: string, email: string) => void
  continueAsGuest: () => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => loadUser())
  const [isLoading] = useState(false)

  const login = useCallback((name: string, email: string) => {
    const next: AuthUser = { name: name.trim() || 'Planner', email, isGuest: false }
    saveUser(next)
    setUser(next)
  }, [])

  const continueAsGuest = useCallback(() => {
    const next: AuthUser = { name: 'Guest', email: null, isGuest: true }
    saveUser(next)
    setUser(next)
  }, [])

  const logout = useCallback(() => {
    clearUser()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, isLoading, login, continueAsGuest, logout }),
    [user, isLoading, login, continueAsGuest, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
