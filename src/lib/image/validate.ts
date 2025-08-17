export type ValidationResult = {
  ok: boolean
  issues: string[]
}

function analyzeAlphaBoundingBox(img: HTMLImageElement) {
  const w = img.width
  const h = img.height
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0)
  const { data } = ctx.getImageData(0, 0, w, h)
  let minX = w,
    minY = h,
    maxX = 0,
    maxY = 0
  let hasOpaque = false
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const a = data[i + 3]
      if (a > 10) {
        hasOpaque = true
        if (x < minX) minX = x
        if (y < minY) minY = y
        if (x > maxX) maxX = x
        if (y > maxY) maxY = y
      }
    }
  }
  if (!hasOpaque) return { hasOpaque: false }
  const bboxWidth = maxX - minX + 1
  const bboxHeight = maxY - minY + 1
  const marginLeft = minX / w
  const marginTop = minY / h
  const marginRight = (w - (maxX + 1)) / w
  const marginBottom = (h - (maxY + 1)) / h
  const marginMin = Math.min(marginLeft, marginRight, marginTop, marginBottom)
  return {
    hasOpaque: true,
    bbox: { minX, minY, maxX, maxY, bboxWidth, bboxHeight },
    margins: { left: marginLeft, right: marginRight, top: marginTop, bottom: marginBottom, min: marginMin },
  }
}

function estimateEdgeDensity(img: HTMLImageElement): number {
  const w = img.width
  const h = img.height
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0)
  const { data } = ctx.getImageData(0, 0, w, h)
  let edges = 0
  let total = 0
  // ライトな勾配（近傍差分）でエッジ近似
  // 1px ステップで走査（小型画像でも十分高速）
  for (let y = 0; y < h - 1; y++) {
    for (let x = 0; x < w - 1; x++) {
      const i = (y * w + x) * 4
      const r = data[i], g = data[i + 1], b = data[i + 2]
      const g1 = 0.299 * r + 0.587 * g + 0.114 * b
      const j = (y * w + (x + 1)) * 4
      const r2 = data[j], g2 = data[j + 1], b2 = data[j + 2]
      const g2v = 0.299 * r2 + 0.587 * g2 + 0.114 * b2
      const k = ((y + 1) * w + x) * 4
      const r3 = data[k], g3 = data[k + 1], b3 = data[k + 2]
      const g3v = 0.299 * r3 + 0.587 * g3 + 0.114 * b3
      const dx = Math.abs(g2v - g1)
      const dy = Math.abs(g3v - g1)
      const mag = dx + dy
      if (mag > 80) edges++
      total++
    }
  }
  return total ? edges / total : 0
}

// 走査によるストローク幅のヒント（平均エッジ間隔の推定、px）
function estimateStrokeWidthHint(img: HTMLImageElement): number | null {
  const w = img.width
  const h = img.height
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0)
  const { data } = ctx.getImageData(0, 0, w, h)
  const rows = 16
  let samples = 0
  let sumGap = 0
  for (let r = 0; r < rows; r++) {
    const y = Math.floor((r * h) / rows)
    let lastEdgeX: number | null = null
    for (let x = 0; x < w - 1; x++) {
      const i = (y * w + x) * 4
      const j = (y * w + (x + 1)) * 4
      const g1 = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
      const g2 = 0.299 * data[j] + 0.587 * data[j + 1] + 0.114 * data[j + 2]
      if (Math.abs(g2 - g1) > 60) {
        if (lastEdgeX != null) {
          sumGap += x - lastEdgeX
          samples++
        }
        lastEdgeX = x
      }
    }
  }
  if (!samples) return null
  return sumGap / samples
}

export type ValidationOptions = {
  marginMin?: number // 全周最小余白（0..1）
  centerDiffMax?: number // 左右/上下の差の許容（0..1）
  edgeDensityMin?: number // エッジ密度の最小値
  strokeWidthMinPx?: number // 推定ストローク幅の最小px
  maxBytes?: number // 容量上限（bytes）
}

export function validateLineSpec(
  image: HTMLImageElement,
  dataUrl?: string,
  opts: ValidationOptions = {}
): ValidationResult {
  const issues: string[] = []
  const cfg = {
    marginMin: 0.1,
    centerDiffMax: 0.12,
    edgeDensityMin: 0.01,
    strokeWidthMinPx: 3,
    maxBytes: 1_048_576,
    ...opts,
  }
  // 固定サイズ 370x320 を検証
  if (image.width !== 370 || image.height !== 320) {
    issues.push(`画像サイズが不正です（${image.width}x${image.height}）。370x320にしてください`)
  }
  // 透明背景と余白10%（四辺）の簡易検証
  const ana = analyzeAlphaBoundingBox(image)
  if (ana.hasOpaque === false) {
    issues.push('前景が検出できません（完全透明の可能性）')
  } else if (ana.margins) {
    if (ana.margins.min < cfg.marginMin) {
      issues.push('余白が不足しています（全周10%以上を推奨）')
    }
    // センタリング（左右・上下の差が大きい場合に警告）
    const lrDiff = Math.abs(ana.margins.left - ana.margins.right)
    const tbDiff = Math.abs(ana.margins.top - ana.margins.bottom)
    if (lrDiff > cfg.centerDiffMax || tbDiff > cfg.centerDiffMax) {
      issues.push('配置が中央から大きくずれています（左右/上下バランス）')
    }
  }
  // 容量<=1MB の確認（dataURLがあれば）
  if (dataUrl) {
    const base64 = dataUrl.split(',')[1] || ''
    const bytes = Math.floor((base64.length * 3) / 4)
    if (bytes > cfg.maxBytes) issues.push('ファイルサイズが1MBを超えています')
  }
  // 線の太さ（近似）: エッジ密度が極端に低い場合は細すぎる可能性
  const density = estimateEdgeDensity(image)
  if (density < cfg.edgeDensityMin) {
    issues.push('線が細すぎる可能性があります（エッジ密度低）')
  }
  const strokeHint = estimateStrokeWidthHint(image)
  if (strokeHint != null && strokeHint < cfg.strokeWidthMinPx) {
    issues.push('推定ストローク幅が3px未満の可能性があります')
  }
  // 線の太さ3-4px: 厳密判定は未対応（将来対応）
  return { ok: issues.length === 0, issues }
}
