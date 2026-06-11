import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AppContext = createContext(null)

function getBp(w) {
  if (w < 768) return 'mobile'
  if (w < 1024) return 'tablet'
  return 'desktop'
}

function readUser() {
  try {
    const raw = localStorage.getItem('syncly_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(readUser)
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('syncly-theme') === 'dark',
  )
  const [bp, setBp] = useState(() => getBp(window.innerWidth))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
    localStorage.setItem('syncly-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    const fn = () => setBp(getBp(window.innerWidth))
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  const toggleDark = () => setIsDark((d) => !d)

  const login = useCallback((accessToken, refreshToken, email, fullName) => {
    localStorage.setItem('access_token', accessToken)
    localStorage.setItem('refresh_token', refreshToken)
    const displayName = fullName || email.split('@')[0]
    const u = {
      email,
      name: displayName,
      initials: displayName[0].toUpperCase(),
    }
    localStorage.setItem('syncly_user', JSON.stringify(u))
    setUser(u)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('syncly_user')
    setUser(null)
  }, [])

  const isAuthenticated = !!localStorage.getItem('access_token') && !!user

  return (
    <AppContext.Provider value={{
      user:            user || { name: 'User', email: '', initials: 'U' },
      isAuthenticated,
      login,
      logout,
      isDark,
      toggleDark,
      isMobile: bp === 'mobile',
      isTablet:  bp === 'tablet',
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
