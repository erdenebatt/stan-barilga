'use client'

import { Lightbulb, Building, Leaf, Box, MapPin, Cpu } from 'lucide-react'
import { useLocale, type Locale } from '@/hooks/use-locale'

interface DevelopmentItem {
  id: string
  title: string
  description: string
  icon: string
  items: string[]
}

const devData: Record<Locale, DevelopmentItem[]> = {
  mn: [
    {
      id: 'innovations',
      title: 'Инноваци',
      description: 'Барилгын салбарт нэвтэрч буй шинэ технологиуд',
      icon: 'lightbulb',
      items: [
        '3D принтерээр барилга хэвлэх технологи',
        'Дроноор барилгын талбай хянах систем',
        'AI-д суурилсан чанарын хяналтын систем',
        'IoT мэдрэгчээр барилгын бүтцийг хянах',
      ],
    },
    {
      id: 'bim',
      title: 'BIM технологи',
      description: 'Барилгын мэдээллийн загварчлалын технологийн нэвтрүүлэлт',
      icon: 'cpu',
      items: [
        'BIM стандартын боловсруулалт',
        'BIM сургалтын хөтөлбөрүүд',
        'BIM програм хангамжийн харьцуулалт',
        'Амжилттай кейс судалгаанууд',
      ],
    },
    {
      id: 'green',
      title: 'Ногоон барилга',
      description: 'Байгаль орчинд ээлтэй, эрчим хүчний хэмнэлттэй барилга',
      icon: 'leaf',
      items: [
        'Нарны эрчим хүчний систем',
        'Пассив барилгын зарчим',
        'Дахин боловсруулсан материал',
        'LEED болон BREEAM гэрчилгээ',
      ],
    },
    {
      id: 'projects',
      title: 'Томоохон төслүүд',
      description: '2026 онд хэрэгжиж буй томоохон барилгын төслүүд',
      icon: 'building',
      items: [
        'Шинэ нисэх буудлын терминал (III шат)',
        'Улаанбаатар-Дархан хурдны зам',
        'Төв талбайн шинэчлэл',
        'Олон улсын шинжлэх ухааны паркийн барилга',
      ],
    },
    {
      id: 'smartcity',
      title: 'Ухаалаг хот',
      description: 'Ухаалаг хот төлөвлөлтийн шийдлүүд',
      icon: 'mappin',
      items: [
        'Ухаалаг тээврийн систем',
        'Ухаалаг эрчим хүчний удирдлага',
        'Дижитал ихэр (Digital Twin) технологи',
        'Ухаалаг хог хаягдлын менежмент',
      ],
    },
    {
      id: 'standards',
      title: 'Стандарт, норм',
      description: 'Барилгын шинэчлэгдсэн стандарт, дүрэм журам',
      icon: 'box',
      items: [
        'Газар хөдлөлтөд тэсвэртэй барилгын стандарт',
        'Галын аюулгүй байдлын шинэ дүрэм',
        'Хөгжлийн бэрхшээлтэй иргэдэд зориулсан стандарт',
        'Эрчим хүчний хэмнэлтийн стандарт',
      ],
    },
  ],
  en: [
    {
      id: 'innovations',
      title: 'Innovations',
      description: 'New technologies being introduced in the construction sector',
      icon: 'lightbulb',
      items: [
        '3D printing technology for buildings',
        'Drone-based construction site monitoring',
        'AI-powered quality control systems',
        'IoT sensor-based structural monitoring',
      ],
    },
    {
      id: 'bim',
      title: 'BIM Technology',
      description: 'Building Information Modeling technology adoption',
      icon: 'cpu',
      items: [
        'BIM standard development',
        'BIM training programs',
        'BIM software comparison',
        'Successful case studies',
      ],
    },
    {
      id: 'green',
      title: 'Green Building',
      description: 'Environmentally friendly, energy-efficient construction',
      icon: 'leaf',
      items: [
        'Solar energy systems',
        'Passive building principles',
        'Recycled materials',
        'LEED and BREEAM certification',
      ],
    },
    {
      id: 'projects',
      title: 'Major Projects',
      description: 'Major construction projects underway in 2026',
      icon: 'building',
      items: [
        'New Airport Terminal (Phase III)',
        'Ulaanbaatar-Darkhan Expressway',
        'Central Square Renovation',
        'International Science Park Building',
      ],
    },
    {
      id: 'smartcity',
      title: 'Smart City',
      description: 'Smart city planning solutions',
      icon: 'mappin',
      items: [
        'Smart transportation system',
        'Smart energy management',
        'Digital Twin technology',
        'Smart waste management',
      ],
    },
    {
      id: 'standards',
      title: 'Standards & Regulations',
      description: 'Updated construction standards and regulations',
      icon: 'box',
      items: [
        'Earthquake-resistant building standards',
        'New fire safety regulations',
        'Accessibility standards',
        'Energy efficiency standards',
      ],
    },
  ],
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  lightbulb: Lightbulb,
  cpu: Cpu,
  leaf: Leaf,
  building: Building,
  mappin: MapPin,
  box: Box,
}

export default function DevelopmentPage() {
  const { locale, t } = useLocale()
  const items = devData[locale]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy">{t.sections.development.title}</h1>
        <p className="mt-2 text-gray-500">{t.sections.development.description}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = iconMap[item.icon] || Lightbulb
          return (
            <div
              key={item.id}
              className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-gold/30 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-xl bg-gold/10 p-3">
                <Icon className="h-6 w-6 text-gold-dark" />
              </div>
              <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{item.description}</p>
              <ul className="mt-4 space-y-2">
                {item.items.map((subItem, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {subItem}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
