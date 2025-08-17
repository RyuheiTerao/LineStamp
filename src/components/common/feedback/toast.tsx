'use client'
import { useEffect } from 'react'
import { useToast } from '@/store/toast'

export function ToastViewport() {
  const { items, dismiss } = useToast()
  useEffect(() => {
    const timers = items.map((t) => setTimeout(() => dismiss(t.id), 3000))
    return () => {
      timers.forEach(clearTimeout)
    }
  }, [items, dismiss])
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {items.map((t) => (
        <div
          key={t.id}
          className={
            'rounded-md px-3 py-2 text-sm shadow ' +
            (t.type === 'success'
              ? 'bg-green-600 text-white'
              : t.type === 'error'
              ? 'bg-red-600 text-white'
              : 'bg-gray-800 text-white')
          }
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}

