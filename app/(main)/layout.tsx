'use client'

import { useLocale } from '@/hooks/use-locale'
import { Header } from '@/components/shared/header'
import { Footer } from '@/components/shared/footer'

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, t } = useLocale()

  return (
    <>
      <Header locale={locale} setLocale={setLocale} t={t} />
      <main className="min-h-screen pt-16">{children}</main>
      <Footer t={t} />
    </>
  )
}
