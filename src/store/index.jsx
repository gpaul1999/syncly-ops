import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

function getBp(w) {
  if (w < 768) return 'mobile'
  if (w < 1024) return 'tablet'
  return 'desktop'
}

export function AppProvider({ children }) {
  const [user] = useState({ name: 'Admin', email: 'admin@syncly.vn', initials: 'AD' })
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('syncly-theme') === 'dark'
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

  return (
    <AppContext.Provider value={{
      user, isDark, toggleDark,
      isMobile: bp === 'mobile',
      isTablet: bp === 'tablet',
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
