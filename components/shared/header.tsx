'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Building2, Menu, X, Search } from 'lucide-react'
import { LanguageToggle } from './language-toggle'
import { type Locale } from '@/hooks/use-locale'
import type mnCommon from '@/lib/i18n/mn/common.json'

interface HeaderProps {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: typeof mnCommon
}

const navItems = [
  { key: 'news', href: '/medee' },
  { key: 'research', href: '/sudalgaa' },
  { key: 'development', href: '/hogzhil' },
  { key: 'reports', href: '/tailan' },
  { key: 'whoIsWho', href: '/hen-n-hen-be' },
] as const

export function Header({ locale, setLocale, t }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full border-b border-navy/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy">
            <Building2 className="h-5 w-5 text-gold" />
          </div>
          <div className="hidden sm:block">
            <span className="text-lg font-bold text-navy">
              {t.site.name}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-navy/5 hover:text-navy"
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <button className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-navy/5 hover:text-navy">
            <Search className="h-5 w-5" />
          </button>
          <LanguageToggle locale={locale} setLocale={setLocale} />
          <button
            className="rounded-lg p-2 text-gray-500 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="border-t border-navy/10 bg-white px-4 py-3 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-navy/5 hover:text-navy"
              onClick={() => setMobileOpen(false)}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
