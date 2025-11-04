import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext({})

export function ThemeProvider({ children }) {
  const [primary, setPrimary] = useState('#2563eb')
  const [bg, setBg] = useState('#ffffff')

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement
      root.style.setProperty('--primary', primary)
      root.style.setProperty('--bg', bg)
    }
  }, [primary, bg])

  return (
    <ThemeContext.Provider value={{ primary, setPrimary, bg, setBg }}>
      {children}
    </ThemeContext.Provider>
  )
}
