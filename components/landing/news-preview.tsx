'use client'

import Link from 'next/link'
import { ArrowRight, Clock, Tag } from 'lucide-react'
import type mnCommon from '@/lib/i18n/mn/common.json'
import { type Locale } from '@/hooks/use-locale'

interface NewsPreviewProps {
  t: typeof mnCommon
  locale: Locale
}

// Sample news data
const sampleNews = {
  mn: [
    {
      id: '1',
      title: 'Улаанбаатар хотод 15,000 айлын орон сууцны төсөл эхэлнэ',
      summary: 'Засгийн газрын шийдвэрээр 2026-2028 онд нийт 15,000 айлын орон сууцны цогцолбор баригдана.',
      category: 'Барилга',
      date: '2026-03-15',
      image: null,
    },
    {
      id: '2',
      title: 'Барилгын материалын үнэ 2026 оны эхний улиралд тогтворжлоо',
      summary: 'Цемент, арматурын үнэ өмнөх оноос 5-8%-аар буурсан нь салбарт эерэг нөлөө үзүүлж байна.',
      category: 'Зах зээл',
      date: '2026-03-12',
      image: null,
    },
    {
      id: '3',
      title: 'BIM технологийг барилгын салбарт нэвтрүүлэх хууль батлагдлаа',
      summary: 'Монгол Улсын Их Хурал барилгын мэдээллийн загварчлалын технологийг албан ёсоор нэвтрүүлэх тухай хууль батлав.',
      category: 'Бодлого',
      date: '2026-03-10',
      image: null,
    },
    {
      id: '4',
      title: 'Ногоон барилгын стандарт шинэчлэгдлээ',
      summary: 'Эрчим хүчний хэмнэлттэй барилгын шинэ стандартууд 2026 оны 7-р сараас хэрэгжиж эхэлнэ.',
      category: 'Стандарт',
      date: '2026-03-08',
      image: null,
    },
  ],
  en: [
    {
      id: '1',
      title: '15,000 Unit Housing Project Launches in Ulaanbaatar',
      summary: 'Government decision to build 15,000 apartment complexes between 2026-2028.',
      category: 'Construction',
      date: '2026-03-15',
      image: null,
    },
    {
      id: '2',
      title: 'Construction Material Prices Stabilize in Q1 2026',
      summary: 'Cement and rebar prices decreased 5-8% from previous year, positively impacting the sector.',
      category: 'Market',
      date: '2026-03-12',
      image: null,
    },
    {
      id: '3',
      title: 'BIM Technology Adoption Law Passed',
      summary: 'Parliament officially passed legislation to introduce Building Information Modeling technology.',
      category: 'Policy',
      date: '2026-03-10',
      image: null,
    },
    {
      id: '4',
      title: 'Green Building Standards Updated',
      summary: 'New energy-efficient building standards will take effect from July 2026.',
      category: 'Standards',
      date: '2026-03-08',
      image: null,
    },
  ],
}

export function NewsPreview({ t, locale }: NewsPreviewProps) {
  const news = sampleNews[locale]

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-navy">{t.sections.news.latest}</h2>
          <Link
            href="/medee"
            className="flex items-center gap-1 text-sm font-medium text-navy hover:text-gold"
          >
            {t.sections.news.all}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {news.map((item) => (
            <Link
              key={item.id}
              href={`/medee/${item.id}`}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:shadow-lg"
            >
              {/* Placeholder image */}
              <div className="h-40 bg-gradient-to-br from-navy/10 to-gold/10" />
              <div className="p-4">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Tag className="h-3 w-3" />
                  <span>{item.category}</span>
                  <span className="text-gray-300">|</span>
                  <Clock className="h-3 w-3" />
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-2 line-clamp-2 text-sm font-semibold text-navy group-hover:text-gold-dark">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                  {item.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
