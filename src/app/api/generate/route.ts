import { NextRequest, NextResponse } from 'next/server'
import { ServerDummyGenerator } from '@/lib/image-generation/server-dummy'
import { broadcast } from '@/lib/server/events'
import type { GenerateParams } from '@/types/image'

const generator = new ServerDummyGenerator()

export async function POST(req: NextRequest) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 30000)
  try {
    const body = (await req.json()) as Partial<GenerateParams>
    const prompts = body.prompts ?? []
    // サイズは370x320で固定
    const size: '370x320' = '370x320'
    if (!Array.isArray(prompts) || prompts.length === 0) {
      return NextResponse.json({ error: 'prompts is required' }, { status: 400 })
    }
    const res = await retry(() => generator.generateBatch({ prompts, size }), 3)
    const chan = req.headers.get('x-progress-channel') || undefined
    if (chan) broadcast(chan, 'batch_done', { count: prompts.length, ts: Date.now() })
    return NextResponse.json({ images: res })
  } catch (e: any) {
    const message = e?.name === 'AbortError' ? 'timeout' : e?.message || 'unknown'
    return NextResponse.json({ error: message }, { status: 500 })
  } finally {
    clearTimeout(timeout)
  }
}

async function retry<T>(fn: () => Promise<T>, times: number): Promise<T> {
  let attempt = 0
  // simple rate-limit: minimal delay between attempts
  while (true) {
    try {
      return await fn()
    } catch (e) {
      attempt++
      if (attempt >= times) throw e
      const delay = 250 * Math.pow(2, attempt)
      await new Promise((r) => setTimeout(r, delay))
    }
  }
}
