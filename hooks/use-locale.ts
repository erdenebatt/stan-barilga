'use client'

import { useState, useCallback, useEffect } from 'react'
import mnCommon from '@/lib/i18n/mn/common.json'
import enCommon from '@/lib/i18n/en/common.json'

export type Locale = 'mn' | 'en'

const translations: Record<Locale, typeof mnCommon> = {
  mn: mnCommon,
  en: enCommon,
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>('mn')

  useEffect(() => {
    const saved = localStorage.getItem('barilga-locale') as Locale | null
    if (saved && (saved === 'mn' || saved === 'en')) {
      setLocaleState(saved)
    }
  }, [])

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem('barilga-locale', newLocale)
  }, [])

  const t = translations[locale]

  return { locale, setLocale, t }
}

// Helper to get nested translation value
export function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split('.')
  let current: unknown = obj
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key]
    } else {
      return path
    }
  }
  return typeof current === 'string' ? current : path
}
