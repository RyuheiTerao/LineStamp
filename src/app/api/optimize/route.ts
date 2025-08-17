import { NextRequest, NextResponse } from 'next/server'
import sharp from 'sharp'

export const runtime = 'nodejs'

type Body = { images: string[] }

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<Body>
    const images = Array.isArray(body.images) ? body.images : []
    if (images.length === 0) return NextResponse.json({ images: [] })
    const out: string[] = []
    for (const dataUrl of images) {
      const base64 = dataUrl.split(',')[1] || ''
      const buf = Buffer.from(base64, 'base64')
      const optimized = await sharp(buf)
        .png({ compressionLevel: 9, palette: true, effort: 10 })
        .toBuffer()
      const result = `data:image/png;base64,${optimized.toString('base64')}`
      out.push(result)
    }
    return NextResponse.json({ images: out })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'optimize_failed' }, { status: 500 })
  }
}

