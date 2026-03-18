'use client'

import { useState } from 'react'
import { Building2, User, Award, Landmark, Users, Filter, MapPin, ExternalLink } from 'lucide-react'
import { useLocale, type Locale } from '@/hooks/use-locale'

type TabKey = 'companies' | 'leaders' | 'architects' | 'engineers' | 'associations'

interface Company {
  name: string
  description: string
  established: string
  employees: string
  specialty: string
  location: string
}

interface Person {
  name: string
  title: string
  organization: string
  expertise: string
}

interface Association {
  name: string
  description: string
  members: string
  founded: string
}

const companiesData: Record<Locale, Company[]> = {
  mn: [
    { name: 'МАК ХХК', description: 'Монголын анхны барилгын компаниудын нэг. Орон сууц, арилжааны барилга.', established: '1992', employees: '2,500+', specialty: 'Орон сууц, арилжааны барилга', location: 'Улаанбаатар' },
    { name: 'Ньюком Групп', description: 'Монголын тэргүүлэгч үл хөдлөх хөрөнгийн компани.', established: '1998', employees: '3,000+', specialty: 'Үл хөдлөх хөрөнгө, барилга', location: 'Улаанбаатар' },
    { name: 'Монголын Барилгын Корпораци', description: 'Томоохон дэд бүтцийн төслүүд хэрэгжүүлдэг компани.', established: '2005', employees: '1,800+', specialty: 'Дэд бүтэц, зам', location: 'Улаанбаатар' },
    { name: 'Тавантолгой Бүтээн Байгуулалт', description: 'Уул уурхайн дэд бүтцийн барилга.', established: '2010', employees: '1,200+', specialty: 'Уул уурхайн дэд бүтэц', location: 'Өмнөговь' },
    { name: 'Хан Архитект', description: 'Орчин үеийн архитектурын дизайн, зураг төсөл.', established: '2003', employees: '150+', specialty: 'Архитектур, дизайн', location: 'Улаанбаатар' },
    { name: 'Сити Девелопмент', description: 'Орон сууцны хороолол, хот төлөвлөлтийн төслүүд.', established: '2008', employees: '800+', specialty: 'Орон сууцны хороолол', location: 'Улаанбаатар' },
  ],
  en: [
    { name: 'MAK LLC', description: 'One of Mongolia\'s first construction companies. Residential and commercial buildings.', established: '1992', employees: '2,500+', specialty: 'Residential, Commercial', location: 'Ulaanbaatar' },
    { name: 'Newcom Group', description: 'Leading Mongolian real estate and development company.', established: '1998', employees: '3,000+', specialty: 'Real Estate, Construction', location: 'Ulaanbaatar' },
    { name: 'Mongolia Construction Corporation', description: 'Major infrastructure project executor.', established: '2005', employees: '1,800+', specialty: 'Infrastructure, Roads', location: 'Ulaanbaatar' },
    { name: 'Tavan Tolgoi Construction', description: 'Mining infrastructure construction.', established: '2010', employees: '1,200+', specialty: 'Mining Infrastructure', location: 'Umnugobi' },
    { name: 'Khan Architect', description: 'Modern architectural design and planning.', established: '2003', employees: '150+', specialty: 'Architecture, Design', location: 'Ulaanbaatar' },
    { name: 'City Development', description: 'Residential district and urban planning projects.', established: '2008', employees: '800+', specialty: 'Residential Districts', location: 'Ulaanbaatar' },
  ],
}

const leadersData: Record<Locale, Person[]> = {
  mn: [
    { name: 'Б. Бат-Эрдэнэ', title: 'Гүйцэтгэх захирал', organization: 'МАК ХХК', expertise: 'Барилгын менежмент' },
    { name: 'Д. Оюунбилэг', title: 'Ерөнхий архитектор', organization: 'Хан Архитект', expertise: 'Архитектур дизайн' },
    { name: 'Ц. Мөнхбат', title: 'Ерөнхийлөгч', organization: 'Барилгачдын холбоо', expertise: 'Барилгын бодлого' },
    { name: 'Г. Сарантуяа', title: 'Инженерийн хэлтсийн дарга', organization: 'Ньюком Групп', expertise: 'Бүтцийн инженерчлэл' },
  ],
  en: [
    { name: 'B. Bat-Erdene', title: 'CEO', organization: 'MAK LLC', expertise: 'Construction Management' },
    { name: 'D. Oyunbileg', title: 'Chief Architect', organization: 'Khan Architect', expertise: 'Architectural Design' },
    { name: 'Ts. Munkhbat', title: 'President', organization: 'Builders Association', expertise: 'Construction Policy' },
    { name: 'G. Sarantuya', title: 'Head of Engineering', organization: 'Newcom Group', expertise: 'Structural Engineering' },
  ],
}

const associationsData: Record<Locale, Association[]> = {
  mn: [
    { name: 'Монголын Барилгачдын Холбоо', description: 'Барилгын салбарын мэргэжилтнүүдийн нэгдсэн холбоо.', members: '5,000+', founded: '1990' },
    { name: 'Архитекторуудын Холбоо', description: 'Монголын архитекторуудын мэргэжлийн холбоо.', members: '800+', founded: '1995' },
    { name: 'Барилгын Материал Үйлдвэрлэгчдийн Холбоо', description: 'Дотоодын барилгын материалын үйлдвэрлэгчдийн холбоо.', members: '200+', founded: '2002' },
  ],
  en: [
    { name: 'Mongolia Builders Association', description: 'Unified association of construction professionals.', members: '5,000+', founded: '1990' },
    { name: 'Architects Association', description: 'Professional association of Mongolian architects.', members: '800+', founded: '1995' },
    { name: 'Building Materials Manufacturers Association', description: 'Association of domestic building material producers.', members: '200+', founded: '2002' },
  ],
}

const tabs: { key: TabKey; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'companies', icon: Building2 },
  { key: 'leaders', icon: User },
  { key: 'architects', icon: Award },
  { key: 'associations', icon: Landmark },
]

export default function WhoIsWhoPage() {
  const { locale, t } = useLocale()
  const [activeTab, setActiveTab] = useState<TabKey>('companies')
  const companies = companiesData[locale]
  const leaders = leadersData[locale]
  const associations = associationsData[locale]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy">{t.sections.whoIsWho.title}</h1>
        <p className="mt-2 text-gray-500">{t.sections.whoIsWho.description}</p>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex flex-wrap gap-2 border-b border-gray-200 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-navy text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {t.sections.whoIsWho[tab.key]}
          </button>
        ))}
      </div>

      {/* Companies Tab */}
      {activeTab === 'companies' && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => (
            <div key={company.name} className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-gold/30 hover:shadow-lg">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-navy/5">
                <Building2 className="h-7 w-7 text-navy" />
              </div>
              <h3 className="text-lg font-semibold text-navy">{company.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{company.description}</p>
              <div className="mt-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <MapPin className="h-3 w-3" /> {company.location}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Users className="h-3 w-3" /> {company.employees}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Award className="h-3 w-3" /> {company.specialty}
                </div>
              </div>
              <div className="mt-4 border-t border-gray-100 pt-3 text-xs text-gray-400">
                {locale === 'mn' ? 'Байгуулагдсан' : 'Established'}: {company.established}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Leaders Tab */}
      {(activeTab === 'leaders' || activeTab === 'architects' || activeTab === 'engineers') && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {leaders.map((person) => (
            <div key={person.name} className="rounded-2xl border border-gray-200 bg-white p-5 text-center transition-all hover:shadow-lg">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
                <User className="h-8 w-8 text-gold-dark" />
              </div>
              <h3 className="text-base font-semibold text-navy">{person.name}</h3>
              <p className="text-sm text-gold-dark">{person.title}</p>
              <p className="mt-1 text-xs text-gray-500">{person.organization}</p>
              <div className="mt-3 rounded-lg bg-gray-50 px-3 py-1.5 text-xs text-gray-600">
                {person.expertise}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Associations Tab */}
      {activeTab === 'associations' && (
        <div className="space-y-4">
          {associations.map((assoc) => (
            <div key={assoc.name} className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-6 transition-all hover:shadow-lg">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brick/10">
                <Landmark className="h-6 w-6 text-brick" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-navy">{assoc.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{assoc.description}</p>
                <div className="mt-2 flex gap-4 text-xs text-gray-400">
                  <span><Users className="mr-1 inline h-3 w-3" />{assoc.members} {locale === 'mn' ? 'гишүүн' : 'members'}</span>
                  <span>{locale === 'mn' ? 'Байгуулагдсан' : 'Founded'}: {assoc.founded}</span>
                </div>
              </div>
              <button className="flex items-center gap-1 text-sm text-navy hover:text-gold">
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
