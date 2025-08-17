'use client'
import { useState } from 'react'
import { split2x2 } from '@/lib/image/split'
import { validateLineSpec } from '@/lib/image/validate'
import { useValidationConfig } from '@/store/validation'
import { Button } from '@/components/ui/button'
import { zipAndDownload } from '@/lib/download/zip'

export function SplitPanel() {
  const [grid, setGrid] = useState<string | null>(null)
  const [parts, setParts] = useState<string[]>([])
  const [issues, setIssues] = useState<string[][]>([])
  const vcfg = useValidationConfig()

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = async () => {
      const dataUrl = String(reader.result)
      setGrid(dataUrl)
      const out = await split2x2(dataUrl)
      setParts(out)
      const validations: string[][] = []
      for (const p of out) {
        const img = new Image()
        await new Promise<void>((r) => {
          img.onload = () => r()
          img.src = p
        })
        const vr = validateLineSpec(img, p, { marginMin: vcfg.marginMin, centerDiffMax: vcfg.centerDiffMax, edgeDensityMin: vcfg.edgeDensityMin, strokeWidthMinPx: vcfg.strokeWidthMinPx, maxBytes: vcfg.maxBytes })
        validations.push(vr.issues)
      }
      setIssues(validations)
    }
    reader.readAsDataURL(f)
  }

  function zipAll() {
    zipAndDownload(
      parts.map((p, i) => ({ name: `split_${String(i + 1).padStart(2, '0')}.png`, dataUrl: p })),
      'splits'
    )
  }

  return (
    <div className="space-y-3">
      <div className="rounded-md border bg-white p-4">
        <label className="block text-sm font-medium mb-2">2×2グリッド画像を選択</label>
        <input type="file" accept="image/png,image/jpeg" onChange={onFile} />
      </div>
      {grid && (
        <div className="rounded-md border bg-white p-4">
          <div className="mb-2 text-sm text-gray-600">プレビュー</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={grid} alt="grid" className="max-w-full rounded border" />
        </div>
      )}
      {parts.length > 0 && (
        <div className="rounded-md border bg-white p-4 space-y-2">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">分割結果（{parts.length}枚）</div>
            <Button variant="secondary" onClick={zipAll}>
              ZIPダウンロード
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {parts.map((p, i) => (
              <div key={i} className="space-y-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p} alt={`part-${i}`} className="w-full rounded border" />
                {issues[i]?.length ? (
                  <div className="text-xs text-red-600">{issues[i].join(' / ')}</div>
                ) : (
                  <div className="text-xs text-green-700">検証OK</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
