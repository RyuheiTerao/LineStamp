import './globals.css'
import type { ReactNode } from 'react'
import { ToastViewport } from '@/components/common/feedback/toast'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { Inter } from 'next/font/google'
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata = {
  title: 'LINE Stamp Generator',
  description: '40枚のLINEスタンプを自動生成',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" className="h-full">
      <body className={`${inter.variable} min-h-screen text-gray-900 dark:text-gray-100`}>
        <header className="border-b border-white/20 bg-white/60 backdrop-blur-md dark:bg-gray-900/60">
          <div className="mx-auto max-w-5xl px-4 py-3 font-semibold flex items-center justify-between">
            <div>LINE Stamp Generator</div>
            <ThemeToggle /></div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
        <footer className="border-t border-white/20 bg-white/60 backdrop-blur-md dark:bg-gray-900/60">
          <div className="mx-auto max-w-5xl px-4 py-3 text-sm text-gray-500 dark:text-gray-400">© 2025</div>
        </footer>
        <ToastViewport />
      </body>
    </html>
  )
}
