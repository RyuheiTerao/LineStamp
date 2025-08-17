import type { NextRequest } from 'next/server'

export const runtime = 'nodejs'

export async function GET(_req: NextRequest) {
  const readable = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder()
      const send = (event: string, data: any) => {
        const chunk = `event: ${event}\n` + `data: ${JSON.stringify(data)}\n\n`
        controller.enqueue(encoder.encode(chunk))
      }
      send('hello', { ts: Date.now() })
      let i = 0
      const id = setInterval(() => {
        i += 1
        send('tick', { i, ts: Date.now() })
        if (i >= 10) {
          send('done', { ok: true })
          clearInterval(id)
          controller.close()
        }
      }, 1000)
    },
  })
  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  })
}

