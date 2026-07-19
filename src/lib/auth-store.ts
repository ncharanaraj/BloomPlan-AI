export interface AuthUser {
  name: string
  email: string | null
  isGuest: boolean
}

const KEY = 'bloomplan:auth-user'

/**
 * Mock auth persistence. There is no backend, so a user record is simply
 * kept in localStorage. Swap this for real session/token handling when a
 * backend exists — nothing else in the app needs to change since consumers
 * only rely on the `AuthUser` shape via `useAuth()`.
 */
export function saveUser(user: AuthUser) {
  try {
    localStorage.setItem(KEY, JSON.stringify(user))
  } catch {
    // ignore storage failures (e.g. private browsing)
  }
}

export function loadUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

export function clearUser() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}
