'use client'

import Link from 'next/link'
import { Building2, Mail, Phone, MapPin } from 'lucide-react'
import type mnCommon from '@/lib/i18n/mn/common.json'

interface FooterProps {
  t: typeof mnCommon
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold/20">
                <Building2 className="h-5 w-5 text-gold" />
              </div>
              <span className="text-lg font-bold text-gold">{t.site.name}</span>
            </div>
            <p className="mt-3 text-sm text-gray-400">
              {t.footer.aboutText}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
              {t.footer.links}
            </h3>
            <ul className="space-y-2">
              <li><Link href="/medee" className="text-sm text-gray-400 hover:text-white">{t.nav.news}</Link></li>
              <li><Link href="/sudalgaa" className="text-sm text-gray-400 hover:text-white">{t.nav.research}</Link></li>
              <li><Link href="/hogzhil" className="text-sm text-gray-400 hover:text-white">{t.nav.development}</Link></li>
              <li><Link href="/tailan" className="text-sm text-gray-400 hover:text-white">{t.nav.reports}</Link></li>
              <li><Link href="/hen-n-hen-be" className="text-sm text-gray-400 hover:text-white">{t.nav.whoIsWho}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
              {t.footer.contact}
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="h-4 w-4" />
                {t.footer.email}
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="h-4 w-4" />
                +976 7000-0000
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4" />
                Улаанбаатар хот
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
              {t.footer.about}
            </h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-gray-400 hover:text-white">{t.footer.privacy}</Link></li>
              <li><Link href="#" className="text-sm text-gray-400 hover:text-white">{t.footer.terms}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  )
}
