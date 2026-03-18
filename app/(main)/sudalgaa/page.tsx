'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FileText, Download, Calendar, Users, Filter } from 'lucide-react'
import { useLocale, type Locale } from '@/hooks/use-locale'

const researchData: Record<Locale, Array<{
  id: string
  title: string
  summary: string
  category: string
  date: string
  authors: string
  pages: number
}>> = {
  mn: [
    {
      id: '1',
      title: 'Монголын барилгын зах зээлийн 2025 оны тойм',
      summary: 'Монголын барилгын салбарын зах зээлийн дүн шинжилгээ, чиг хандлага, ирээдүйн төлөв байдлын судалгаа.',
      category: 'Зах зээлийн судалгаа',
      date: '2026-02-28',
      authors: 'БХБЯ, ҮСХ',
      pages: 124,
    },
    {
      id: '2',
      title: 'Хүйтэн уурьд орны барилгын дулаалгын шийдлүүд',
      summary: '-40°C хүртэл хүйтний нөхцөлд барилгын дулаалгын оновчтой шийдлүүдийн харьцуулсан судалгаа.',
      category: 'Технологийн судалгаа',
      date: '2026-02-15',
      authors: 'ШУТИС, МУИС',
      pages: 86,
    },
    {
      id: '3',
      title: 'Ногоон барилгын нэвтрүүлэлтийн үнэлгээ',
      summary: 'Монгол Улсад ногоон барилгын стандартыг нэвтрүүлэх боломж, сорилтуудын цогц үнэлгээ.',
      category: 'Тогтвортой хөгжил',
      date: '2026-01-20',
      authors: 'Ногоон барилга ТББ',
      pages: 72,
    },
    {
      id: '4',
      title: 'Барилгын салбарын аюулгүй байдлын статистик 2025',
      summary: 'Барилгын талбай дахь осол, аюулгүй ажиллагааны нөхцөл байдлын жилийн тайлан.',
      category: 'Аюулгүй байдал',
      date: '2026-01-10',
      authors: 'ХАБЭА',
      pages: 58,
    },
    {
      id: '5',
      title: 'Монголд үйлдвэрлэсэн барилгын материалын чанарын судалгаа',
      summary: 'Дотоодын үйлдвэрлэлийн цемент, блок, тоосго, арматурын чанарын харьцуулсан шинжилгээ.',
      category: 'Материал судлал',
      date: '2025-12-15',
      authors: 'ШУТИС',
      pages: 94,
    },
  ],
  en: [
    {
      id: '1',
      title: 'Mongolia Construction Market Review 2025',
      summary: 'Comprehensive analysis of Mongolia\'s construction sector market trends, and future outlook.',
      category: 'Market Research',
      date: '2026-02-28',
      authors: 'MCUD, NSO',
      pages: 124,
    },
    {
      id: '2',
      title: 'Cold Climate Building Insulation Solutions',
      summary: 'Comparative study of optimal insulation solutions for buildings in conditions down to -40°C.',
      category: 'Technology Research',
      date: '2026-02-15',
      authors: 'MUST, NUM',
      pages: 86,
    },
    {
      id: '3',
      title: 'Green Building Adoption Assessment',
      summary: 'Comprehensive assessment of opportunities and challenges for green building standards in Mongolia.',
      category: 'Sustainability',
      date: '2026-01-20',
      authors: 'Green Building NGO',
      pages: 72,
    },
    {
      id: '4',
      title: 'Construction Safety Statistics 2025',
      summary: 'Annual report on construction site accidents and occupational safety conditions.',
      category: 'Safety',
      date: '2026-01-10',
      authors: 'OSHA Mongolia',
      pages: 58,
    },
    {
      id: '5',
      title: 'Domestically Produced Construction Materials Quality Study',
      summary: 'Comparative quality analysis of domestic cement, blocks, bricks, and rebar.',
      category: 'Materials Science',
      date: '2025-12-15',
      authors: 'MUST',
      pages: 94,
    },
  ],
}

export default function ResearchPage() {
  const { locale, t } = useLocale()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const research = researchData[locale]
  const categories = Object.entries(t.sections.research.categories)

  const filtered = selectedCategory === 'all'
    ? research
    : research.filter((r) => r.category.toLowerCase().includes(selectedCategory))

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy">{t.sections.research.title}</h1>
        <p className="mt-2 text-gray-500">{t.sections.research.description}</p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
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

      {/* Research List */}
      <div className="space-y-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="group rounded-xl border border-gray-200 bg-white p-6 transition-all hover:shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5">
                <FileText className="h-6 w-6 text-navy" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {item.authors}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-navy group-hover:text-gold-dark">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{item.summary}</p>
                <div className="mt-3 flex items-center gap-4">
                  <span className="text-xs text-gray-400">{item.pages} pages</span>
                  <button className="flex items-center gap-1 text-sm font-medium text-navy hover:text-gold">
                    <Download className="h-4 w-4" />
                    PDF
                  </button>
                  <Link href={`/sudalgaa/${item.id}`} className="text-sm font-medium text-navy hover:text-gold">
                    {t.common.seeMore} &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
