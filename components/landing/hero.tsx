'use client'

import { Building2, TrendingUp, Users, Landmark } from 'lucide-react'
import Link from 'next/link'
import type mnCommon from '@/lib/i18n/mn/common.json'

interface HeroProps {
  t: typeof mnCommon
}

export function Hero({ t }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy-light to-navy pt-16">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-gold/20 px-4 py-1.5">
            <Building2 className="h-4 w-4 text-gold" />
            <span className="text-sm font-medium text-gold">barilga.mgl.mn</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>

          <p className="mt-4 text-lg text-gray-300 sm:text-xl">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/medee"
              className="inline-flex items-center rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-gold-light"
            >
              {t.hero.latestNews}
            </Link>
            <Link
              href="/sudalgaa"
              className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t.hero.cta}
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Building2, label: t.stats.totalProjects, value: '2,847' },
            { icon: Users, label: t.stats.activeCompanies, value: '1,250+' },
            { icon: TrendingUp, label: t.stats.totalInvestment, value: `12.5 ${t.stats.trillion}` },
            { icon: Landmark, label: t.stats.employedWorkers, value: `180 ${t.stats.thousand}` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
            >
              <stat.icon className="mb-2 h-5 w-5 text-gold" />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path d="M0 60L1440 60L1440 0C1440 0 1080 60 720 60C360 60 0 0 0 0L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
