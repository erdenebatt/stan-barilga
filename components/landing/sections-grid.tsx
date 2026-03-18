'use client'

import Link from 'next/link'
import { Newspaper, FlaskConical, Rocket, BarChart3, UserCheck } from 'lucide-react'
import type mnCommon from '@/lib/i18n/mn/common.json'

interface SectionsGridProps {
  t: typeof mnCommon
}

const sections = [
  {
    key: 'news' as const,
    href: '/medee',
    icon: Newspaper,
    color: 'bg-sky/10 text-sky',
    borderColor: 'border-sky/20',
    hoverBg: 'hover:bg-sky/5',
  },
  {
    key: 'research' as const,
    href: '/sudalgaa',
    icon: FlaskConical,
    color: 'bg-green-500/10 text-green-600',
    borderColor: 'border-green-500/20',
    hoverBg: 'hover:bg-green-500/5',
  },
  {
    key: 'development' as const,
    href: '/hogzhil',
    icon: Rocket,
    color: 'bg-gold/10 text-gold-dark',
    borderColor: 'border-gold/20',
    hoverBg: 'hover:bg-gold/5',
  },
  {
    key: 'reports' as const,
    href: '/tailan',
    icon: BarChart3,
    color: 'bg-purple-500/10 text-purple-600',
    borderColor: 'border-purple-500/20',
    hoverBg: 'hover:bg-purple-500/5',
  },
  {
    key: 'whoIsWho' as const,
    href: '/hen-n-hen-be',
    icon: UserCheck,
    color: 'bg-brick-light/10 text-brick',
    borderColor: 'border-brick/20',
    hoverBg: 'hover:bg-brick/5',
  },
]

export function SectionsGrid({ t }: SectionsGridProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => {
          const sectionT = t.sections[section.key]
          return (
            <Link
              key={section.key}
              href={section.href}
              className={`group rounded-2xl border ${section.borderColor} p-6 transition-all ${section.hoverBg} hover:shadow-lg`}
            >
              <div className={`mb-4 inline-flex rounded-xl p-3 ${section.color}`}>
                <section.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-navy group-hover:text-navy-light">
                {sectionT.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {sectionT.description}
              </p>
              <span className="mt-4 inline-flex text-sm font-medium text-navy group-hover:underline">
                {t.common.seeMore} &rarr;
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
