import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { fr } from './fr'
import { en } from './en'
import type { Translations } from './fr'

export type Lang = 'fr' | 'en'

const STORAGE_KEY = 'lang'

interface LangContextValue {
  lang: Lang
  t: Translations
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LangContext = createContext<LangContextValue | null>(null)

function detectInitialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY) as Lang | null
  if (stored === 'fr' || stored === 'en') return stored
  // Detect from browser
  const browserLang = navigator.language.toLowerCase()
  return browserLang.startsWith('fr') ? 'fr' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('fr')

  useEffect(() => {
    setLangState(detectInitialLang())
  }, [])

  const setLang = (next: Lang) => {
    setLangState(next)
    localStorage.setItem(STORAGE_KEY, next)
    document.documentElement.lang = next
  }

  const toggleLang = () => setLang(lang === 'fr' ? 'en' : 'fr')

  const t = lang === 'fr' ? fr : en

  return (
    <LangContext.Provider value={{ lang, t, setLang, toggleLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
