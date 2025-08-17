'use client'
import { useEffect, useState } from 'react'

export function ServerProgress() {
  const [msgs, setMsgs] = useState<string[]>([])
  useEffect(() => {
    const es = new EventSource('/api/events')
    const onHello = (e: MessageEvent) => setMsgs((m) => [...m, `hello ${e.data}`])
    const onTick = (e: MessageEvent) => setMsgs((m) => [...m, `tick ${e.data}`])
    const onDone = (e: MessageEvent) => setMsgs((m) => [...m, `done ${e.data}`])
    es.addEventListener('hello', onHello)
    es.addEventListener('tick', onTick)
    es.addEventListener('done', onDone)
    return () => {
      es.close()
    }
  }, [])
  return (
    <div className="rounded-md border bg-white p-3 text-xs text-gray-600">
      <div className="font-medium mb-1">サーバー進捗（SSEデモ）</div>
      <ul className="space-y-1 max-h-32 overflow-auto">
        {msgs.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
        {msgs.length === 0 && <li>接続中...</li>}
      </ul>
    </div>
  )
}

