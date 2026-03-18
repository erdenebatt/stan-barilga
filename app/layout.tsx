import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Барилга.МГЛ.МН | Mongolia Construction Industry Platform',
  description: 'Монголын барилгын салбарын мэдээ, судалгаа, хөгжил, тайлан — нэг дороос. Mongolia construction industry news, research, development, and reports.',
  keywords: ['барилга', 'монгол', 'construction', 'mongolia', 'мэдээ', 'судалгаа', 'хөгжил', 'тайлан'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="mn">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}
