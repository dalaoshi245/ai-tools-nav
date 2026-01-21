import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/lib/auth'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI工具导航 - 发现最好用的AI工具',
  description: '全网最全AI工具导航，收录ChatGPT、Midjourney、Claude等数百款AI工具，提供详细评测、使用教程和官网直达。',
  keywords: ['AI工具', 'ChatGPT', 'Midjourney', 'AI导航', '人工智能', 'AI绘画', 'AI写作'],
  authors: [{ name: 'AI工具导航' }],
  openGraph: {
    title: 'AI工具导航 - 发现最好用的AI工具',
    description: '全网最全AI工具导航，收录数百款AI工具',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
