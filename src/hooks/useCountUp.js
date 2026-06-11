import { useState, useEffect, useRef } from 'react'

export function useCountUp(target, duration = 800) {
  const [value, setValue] = useState(0)
  const prev = useRef(0)

  useEffect(() => {
    if (target == null || target === prev.current) return
    const start = prev.current
    const end   = Number(target) || 0
    const t0    = performance.now()

    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3) // ease-out cubic
      setValue(start + (end - start) * eased)
      if (p < 1) requestAnimationFrame(tick)
      else { setValue(end); prev.current = end }
    }

    requestAnimationFrame(tick)
  }, [target, duration])

  return value
}
