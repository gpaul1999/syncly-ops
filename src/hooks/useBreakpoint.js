import { useState, useEffect } from 'react'

function getBp(w) {
  if (w < 768) return 'mobile'
  if (w < 1024) return 'tablet'
  return 'desktop'
}

export default function useBreakpoint() {
  const [bp, setBp] = useState(() => getBp(window.innerWidth))

  useEffect(() => {
    const fn = () => setBp(getBp(window.innerWidth))
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  return { bp, isMobile: bp === 'mobile', isTablet: bp === 'tablet', isDesktop: bp === 'desktop' }
}
