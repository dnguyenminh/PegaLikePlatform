import { createContext, useContext, useState, useCallback } from 'react'
import enUS from '../locales/en-US.json'
import viVN from '../locales/vi-VN.json'

const messages = { 'en-US': enUS, 'vi-VN': viVN }
const I18nContext = createContext({ locale: 'en-US', t: (k) => k, setLocale: () => {} })

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState(() => localStorage.getItem('bpm-locale') || 'en-US')

  const t = useCallback((key, fallback) => {
    return messages[locale]?.[key] || messages['en-US']?.[key] || fallback || key
  }, [locale])

  const changeLocale = useCallback((newLocale) => {
    setLocale(newLocale)
    localStorage.setItem('bpm-locale', newLocale)
  }, [])

  return (
    <I18nContext.Provider value={{ locale, t, setLocale: changeLocale, availableLocales: Object.keys(messages) }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
