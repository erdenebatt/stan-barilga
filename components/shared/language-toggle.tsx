'use client'

import { type Locale } from '@/hooks/use-locale'

interface LanguageToggleProps {
  locale: Locale
  setLocale: (locale: Locale) => void
}

export function LanguageToggle({ locale, setLocale }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-navy/10 p-1">
      <button
        onClick={() => setLocale('mn')}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
          locale === 'mn'
            ? 'bg-navy text-white shadow-sm'
            : 'text-navy hover:bg-navy/10'
        }`}
      >
        МН
      </button>
      <button
        onClick={() => setLocale('en')}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
          locale === 'en'
            ? 'bg-navy text-white shadow-sm'
            : 'text-navy hover:bg-navy/10'
        }`}
      >
        EN
      </button>
    </div>
  )
}
