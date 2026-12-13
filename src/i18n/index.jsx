import { createContext, useContext, useEffect, useState } from 'react'
import pt from './pt'
import en from './en'

const DICTS = { pt, en }
const LangContext = createContext({ lang: 'pt', t: pt, setLang: () => {} })

function initialLang() {
  try {
    const saved = localStorage.getItem('raizes-lang')
    if (saved && DICTS[saved]) return saved
  } catch { /* sem localStorage */ }
  return 'pt'
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const t = DICTS[lang]

  const setLang = l => {
    setLangState(l)
    try { localStorage.setItem('raizes-lang', l) } catch { /* ignorar */ }
  }

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt'
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  return <LangContext.Provider value={{ lang, t, setLang }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
