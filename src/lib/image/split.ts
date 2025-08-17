export function split2x2(dataUrl: string): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const w = img.width
      const h = img.height
      const cw = Math.floor(w / 2)
      const ch = Math.floor(h / 2)
      const canv = document.createElement('canvas')
      canv.width = cw
      canv.height = ch
      const ctx = canv.getContext('2d')!
      const rects = [
        [0, 0],
        [cw, 0],
        [0, ch],
        [cw, ch],
      ] as const
      const parts: string[] = []
      for (const [x, y] of rects) {
        ctx.clearRect(0, 0, cw, ch)
        ctx.drawImage(img, x, y, cw, ch, 0, 0, cw, ch)
        parts.push(canv.toDataURL('image/png'))
      }
      resolve(parts)
    }
    img.onerror = (e) => reject(e)
    img.src = dataUrl
  })
}

