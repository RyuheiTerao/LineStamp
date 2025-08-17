import sharp from 'sharp'
import type { GenerateParams, GeneratedImage, IImageGenerator } from '@/types/image'

function svgPlaceholder(text: string, w: number, h: number) {
  const safe = text.replace(/[<>]/g, '')
  return `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <style>
      .t { font: ${Math.floor(Math.min(w,h)/10)}px sans-serif; fill: #111827; }
    </style>
    <rect width="100%" height="100%" fill="transparent"/>
    <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" class="t">${safe}</text>
  </svg>`
}

export class ServerDummyGenerator implements IImageGenerator {
  async generateBatch(params: GenerateParams): Promise<GeneratedImage[]> {
    const width = 370
    const height = 320
    const out: GeneratedImage[] = []
    for (const p of params.prompts) {
      const svg = svgPlaceholder(p, width, height)
      const buf = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
      const dataUrl = `data:image/png;base64,${buf.toString('base64')}`
      out.push({ prompt: p, dataUrl })
    }
    return out
  }
}

