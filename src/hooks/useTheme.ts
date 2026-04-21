import { useState, useEffect, useCallback } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'

export function useTheme() {
  const [isDark, setIsDark] = useState(true)

  // Sync with what was already applied by the inline script in index.html
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  // Listen for OS-level changes when no preference is saved
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => {
      setIsDark(e.matches)
      applyTheme(e.matches)
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const toggleTheme = useCallback(() => {
    const next = !isDark

    // Kill all transitions for an instant, flash-free switch (same as Santiago's approach)
    document.querySelectorAll('*').forEach((el) => {
      ;(el as HTMLElement).style.transition = 'none'
    })

    setIsDark(next)
    applyTheme(next)
    localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')

    // Re-enable transitions after next two animation frames
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.querySelectorAll('*').forEach((el) => {
          ;(el as HTMLElement).style.transition = ''
        })
      })
    })
  }, [isDark])

  return { isDark, toggleTheme }
}

function applyTheme(dark: boolean) {
  const h = document.documentElement
  h.classList.toggle('dark', dark)
  h.classList.toggle('light', !dark)

  // Keep meta tags in sync
  const themeColor = document.querySelector('meta[name="theme-color"]')
  if (themeColor) themeColor.setAttribute('content', dark ? '#0a0a0f' : '#f8f8fc')
  const colorScheme = document.querySelector('meta[name="color-scheme"]')
  if (colorScheme) colorScheme.setAttribute('content', dark ? 'dark' : 'light')
}
