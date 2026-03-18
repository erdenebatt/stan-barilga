'use client'

import { BarChart3, Download, Calendar, FileText, TrendingUp, TrendingDown } from 'lucide-react'
import { useLocale, type Locale } from '@/hooks/use-locale'

interface Report {
  id: string
  title: string
  type: string
  date: string
  summary: string
  fileSize: string
}

interface StatItem {
  label: string
  value: string
  change: string
  up: boolean
}

const reportsData: Record<Locale, Report[]> = {
  mn: [
    { id: '1', title: 'Барилгын салбарын 2025 оны жилийн тайлан', type: 'Жилийн тайлан', date: '2026-02-15', summary: 'Барилгын салбарын 2025 оны бүтэн жилийн гүйцэтгэл, тоон мэдээлэл, чиг хандлага.', fileSize: '4.2 MB' },
    { id: '2', title: '2026 оны I улирлын тайлан', type: 'Улирлын тайлан', date: '2026-03-10', summary: '2026 оны эхний улирлын барилгын салбарын гүйцэтгэлийн урьдчилсан тайлан.', fileSize: '2.1 MB' },
    { id: '3', title: 'Орон сууцны зах зээлийн сарын тайлан - 2 сар', type: 'Сарын тайлан', date: '2026-03-05', summary: 'Орон сууцны үнэ, борлуулалт, шинэ нийлүүлэлтийн сарын мэдээлэл.', fileSize: '1.5 MB' },
    { id: '4', title: 'Барилгын материалын үнийн индекс - 2026/03', type: 'Сарын тайлан', date: '2026-03-15', summary: 'Цемент, арматур, блок, тоосго зэрэг үндсэн материалуудын үнийн хөдөлгөөн.', fileSize: '890 KB' },
    { id: '5', title: 'Дэд бүтцийн хөрөнгө оруулалтын тайлан 2025', type: 'Жилийн тайлан', date: '2026-01-30', summary: 'Монгол Улсын дэд бүтцийн салбар дахь хөрөнгө оруулалтын нарийвчилсан тайлан.', fileSize: '3.8 MB' },
  ],
  en: [
    { id: '1', title: 'Construction Sector Annual Report 2025', type: 'Annual Report', date: '2026-02-15', summary: 'Full year performance, statistics, and trends for the construction sector in 2025.', fileSize: '4.2 MB' },
    { id: '2', title: 'Q1 2026 Report', type: 'Quarterly Report', date: '2026-03-10', summary: 'Preliminary first quarter 2026 construction sector performance report.', fileSize: '2.1 MB' },
    { id: '3', title: 'Housing Market Monthly Report - February', type: 'Monthly Report', date: '2026-03-05', summary: 'Monthly data on housing prices, sales, and new supply.', fileSize: '1.5 MB' },
    { id: '4', title: 'Construction Materials Price Index - 2026/03', type: 'Monthly Report', date: '2026-03-15', summary: 'Price movements for core materials: cement, rebar, blocks, and bricks.', fileSize: '890 KB' },
    { id: '5', title: 'Infrastructure Investment Report 2025', type: 'Annual Report', date: '2026-01-30', summary: 'Detailed report on infrastructure sector investments in Mongolia.', fileSize: '3.8 MB' },
  ],
}

const statsData: Record<Locale, StatItem[]> = {
  mn: [
    { label: 'Барилгын салбарын ДНБ-ийн хувь', value: '7.2%', change: '+0.3%', up: true },
    { label: 'Нийт баригдсан талбай (м²)', value: '2.4 сая', change: '+12%', up: true },
    { label: 'Шинэ барилгын зөвшөөрөл', value: '1,847', change: '-3%', up: false },
    { label: 'Дундаж м² үнэ (₮)', value: '3.2 сая', change: '+8%', up: true },
    { label: 'Гадаадын хөрөнгө оруулалт ($)', value: '$245 сая', change: '+15%', up: true },
    { label: 'Ажилчдын тоо', value: '182,500', change: '+5%', up: true },
  ],
  en: [
    { label: 'Construction GDP Share', value: '7.2%', change: '+0.3%', up: true },
    { label: 'Total Built Area (m²)', value: '2.4M', change: '+12%', up: true },
    { label: 'New Building Permits', value: '1,847', change: '-3%', up: false },
    { label: 'Average Price per m² (₮)', value: '3.2M', change: '+8%', up: true },
    { label: 'Foreign Investment ($)', value: '$245M', change: '+15%', up: true },
    { label: 'Workforce', value: '182,500', change: '+5%', up: true },
  ],
}

export default function ReportsPage() {
  const { locale, t } = useLocale()
  const reports = reportsData[locale]
  const stats = statsData[locale]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy">{t.sections.reports.title}</h1>
        <p className="mt-2 text-gray-500">{t.sections.reports.description}</p>
      </div>

      {/* Key Statistics */}
      <div className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-navy">{t.sections.reports.statistics}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="text-sm text-gray-500">{stat.label}</div>
              <div className="mt-1 flex items-end gap-2">
                <span className="text-2xl font-bold text-navy">{stat.value}</span>
                <span className={`flex items-center gap-0.5 text-sm font-medium ${stat.up ? 'text-green-600' : 'text-red-500'}`}>
                  {stat.up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reports List */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-navy">
          {locale === 'mn' ? 'Тайлангууд' : 'Reports'}
        </h2>
        <div className="space-y-4">
          {reports.map((report) => (
            <div
              key={report.id}
              className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-all hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="rounded-full bg-purple-100 px-2.5 py-0.5 font-medium text-purple-700">
                    {report.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {report.date}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-navy group-hover:text-gold-dark">
                  {report.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{report.summary}</p>
              </div>
              <button className="flex shrink-0 items-center gap-1.5 rounded-lg border border-navy/20 px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-white">
                <Download className="h-4 w-4" />
                <span>{t.sections.reports.download}</span>
                <span className="text-xs text-gray-400">({report.fileSize})</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
