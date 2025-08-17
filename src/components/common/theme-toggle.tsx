"use client"
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light'|'dark'>(() => (typeof window !== 'undefined' && document.documentElement.classList.contains('dark')) ? 'dark' : 'light')
  useEffect(() => {
    const cls = document.documentElement.classList
    if (theme === 'dark') cls.add('dark')
    else cls.remove('dark')
    if (typeof window !== 'undefined') localStorage.setItem('theme', theme)
  }, [theme])
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme') as 'light'|'dark'|null
      if (saved) setTheme(saved)
    }
  }, [])
  return (
    <Button variant="secondary" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      {theme === 'dark' ? 'ライト' : 'ダーク'}
    </Button>
  )
}
