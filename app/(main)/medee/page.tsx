'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Clock, Tag, Search, Filter } from 'lucide-react'
import { useLocale, type Locale } from '@/hooks/use-locale'

const newsData: Record<Locale, Array<{
  id: string
  title: string
  summary: string
  category: string
  date: string
  source: string
}>> = {
  mn: [
    {
      id: '1',
      title: 'Улаанбаатар хотод 15,000 айлын орон сууцны төсөл эхэлнэ',
      summary: 'Засгийн газрын шийдвэрээр 2026-2028 онд нийт 15,000 айлын орон сууцны цогцолбор баригдана. Энэ нь нийслэлийн орон сууцны хомсдолыг шийдвэрлэх чухал алхам юм.',
      category: 'Барилга',
      date: '2026-03-15',
      source: 'Монцамэ',
    },
    {
      id: '2',
      title: 'Барилгын материалын үнэ 2026 оны эхний улиралд тогтворжлоо',
      summary: 'Цемент, арматурын үнэ өмнөх оноос 5-8%-аар буурсан нь салбарт эерэг нөлөө үзүүлж байна. Импортын материалын тээврийн зардал буурсантай холбоотой.',
      category: 'Зах зээл',
      date: '2026-03-12',
      source: 'Зууны мэдээ',
    },
    {
      id: '3',
      title: 'BIM технологийг барилгын салбарт нэвтрүүлэх хууль батлагдлаа',
      summary: 'Монгол Улсын Их Хурал барилгын мэдээллийн загварчлалын технологийг албан ёсоор нэвтрүүлэх тухай хууль батлав.',
      category: 'Бодлого',
      date: '2026-03-10',
      source: 'Өдрийн сонин',
    },
    {
      id: '4',
      title: 'Ногоон барилгын стандарт шинэчлэгдлээ',
      summary: 'Эрчим хүчний хэмнэлттэй барилгын шинэ стандартууд 2026 оны 7-р сараас хэрэгжиж эхэлнэ.',
      category: 'Стандарт',
      date: '2026-03-08',
      source: 'БХБЯ',
    },
    {
      id: '5',
      title: 'Дархан-Уул аймагт шинэ цементийн үйлдвэр нээгдлээ',
      summary: 'Жилд 500,000 тонн цемент үйлдвэрлэх хүчин чадалтай үйлдвэр ашиглалтад орлоо.',
      category: 'Дэд бүтэц',
      date: '2026-03-05',
      source: 'Монгол мэдээ',
    },
    {
      id: '6',
      title: 'Барилгын салбарын ажилчдын цалин 15%-аар нэмэгдлээ',
      summary: 'Барилгын салбарын хөдөлмөрийн зах зээлийн судалгаагаар ажилчдын дундаж цалин 15%-аар өслөө.',
      category: 'Зах зээл',
      date: '2026-03-03',
      source: 'ҮСХ',
    },
  ],
  en: [
    {
      id: '1',
      title: '15,000 Unit Housing Project Launches in Ulaanbaatar',
      summary: 'Government decision to build 15,000 apartment complexes between 2026-2028. A key step in addressing the capital\'s housing shortage.',
      category: 'Construction',
      date: '2026-03-15',
      source: 'Montsame',
    },
    {
      id: '2',
      title: 'Construction Material Prices Stabilize in Q1 2026',
      summary: 'Cement and rebar prices decreased 5-8% from previous year, positively impacting the sector. Related to decreased import transportation costs.',
      category: 'Market',
      date: '2026-03-12',
      source: 'Zuunii Medee',
    },
    {
      id: '3',
      title: 'BIM Technology Adoption Law Passed',
      summary: 'Parliament officially passed legislation to introduce Building Information Modeling technology in the construction sector.',
      category: 'Policy',
      date: '2026-03-10',
      source: 'Odriin Sonin',
    },
    {
      id: '4',
      title: 'Green Building Standards Updated',
      summary: 'New energy-efficient building standards will take effect from July 2026.',
      category: 'Standards',
      date: '2026-03-08',
      source: 'MCUD',
    },
    {
      id: '5',
      title: 'New Cement Factory Opens in Darkhan-Uul Province',
      summary: 'Factory with annual production capacity of 500,000 tons of cement begins operations.',
      category: 'Infrastructure',
      date: '2026-03-05',
      source: 'Mongol Medee',
    },
    {
      id: '6',
      title: 'Construction Worker Salaries Increase by 15%',
      summary: 'Labor market survey shows average construction worker salaries increased by 15%.',
      category: 'Market',
      date: '2026-03-03',
      source: 'NSO',
    },
  ],
}

export default function NewsPage() {
  const { locale, t } = useLocale()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const news = newsData[locale]
  const categories = Object.entries(t.sections.news.categories)

  const filtered = selectedCategory === 'all'
    ? news
    : news.filter((n) => n.category.toLowerCase() === selectedCategory)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy">{t.sections.news.title}</h1>
        <p className="mt-2 text-gray-500">{t.sections.news.description}</p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Filter className="h-4 w-4 text-gray-400" />
        {categories.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSelectedCategory(key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              selectedCategory === key
                ? 'bg-navy text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder={t.nav.search + '...'}
          className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-navy focus:ring-1 focus:ring-navy"
        />
      </div>

      {/* News Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={`/medee/${item.id}`}
            className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:shadow-lg"
          >
            <div className="h-48 bg-gradient-to-br from-navy/10 to-gold/10" />
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Tag className="h-3 w-3" />
                <span className="font-medium text-navy">{item.category}</span>
                <span className="text-gray-300">|</span>
                <Clock className="h-3 w-3" />
                <span>{item.date}</span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-navy group-hover:text-gold-dark">
                {item.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-gray-500">{item.summary}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-gray-400">{item.source}</span>
                <span className="text-sm font-medium text-navy group-hover:text-gold">
                  {t.sections.news.readMore} &rarr;
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
