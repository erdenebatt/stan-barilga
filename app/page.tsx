'use client'

import { useLocale } from '@/hooks/use-locale'
import { Header } from '@/components/shared/header'
import { Footer } from '@/components/shared/footer'
import { Hero } from '@/components/landing/hero'
import { SectionsGrid } from '@/components/landing/sections-grid'
import { NewsPreview } from '@/components/landing/news-preview'

export default function HomePage() {
  const { locale, setLocale, t } = useLocale()

  return (
    <>
      <Header locale={locale} setLocale={setLocale} t={t} />
      <main>
        <Hero t={t} />
        <SectionsGrid t={t} />
        <NewsPreview t={t} locale={locale} />
      </main>
      <Footer t={t} />
    </>
  )
}
