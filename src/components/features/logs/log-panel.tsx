'use client'
import { useLogs } from '@/store/logs'

export function LogPanel() {
  const { items, clear } = useLogs()
  return (
    <div className="rounded-md border bg-white p-3 text-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-medium">処理ログ</span>
        <button className="text-blue-600 underline" onClick={clear}>
          クリア
        </button>
      </div>
      <ul className="max-h-48 space-y-1 overflow-auto">
        {items.map((l) => (
          <li key={l.id} className="grid grid-cols-[110px_1fr] gap-2">
            <span className="text-gray-500">
              {new Date(l.ts).toLocaleTimeString()} [{l.level}]
            </span>
            <span>{l.message}</span>
          </li>
        ))}
        {items.length === 0 && <li className="text-gray-500">ログはまだありません</li>}
      </ul>
    </div>
  )
}

