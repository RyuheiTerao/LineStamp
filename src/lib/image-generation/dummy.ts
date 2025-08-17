import { type GenerateParams, type GeneratedImage, type IImageGenerator } from '@/types/image'

function createCanvasPlaceholder(text: string, width: number, height: number): string {
  const canvas = globalThis.document?.createElement('canvas')
  if (canvas) {
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#f1f5f9'
    ctx.fillRect(0, 0, width, height)
    ctx.fillStyle = '#111827'
    ctx.font = `${Math.floor(Math.min(width, height) / 14)}px sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, width / 2, height / 2)
    return canvas.toDataURL('image/png')
  }
  // SSR fallback: generate 1x1 transparent PNG
  return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAukB9WlU3h8AAAAASUVORK5CYII='
}

export class DummyGenerator implements IImageGenerator {
  async generateBatch(params: GenerateParams): Promise<GeneratedImage[]> {
    // 固定サイズ 370x320（横370, 縦320）
    const width = 370
    const height = 320
    return params.prompts.map((p) => ({ prompt: p, dataUrl: createCanvasPlaceholder(p, width, height) }))
  }
}
