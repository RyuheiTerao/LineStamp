import { useSettings } from '@/store/settings'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useValidationConfig } from '@/store/validation'

export function SettingsPanel() {
  const { basePrompt, batchSize, setBasePrompt, setBatchSize } = useSettings()
  const [saved, setSaved] = useState(false)
  const vcfg = useValidationConfig()

  return (
    <div className="rounded-md border bg-white p-4 space-y-4">
      <div>
        <label className="block text-sm font-medium">基本プロンプト</label>
        <textarea
          className="mt-1 w-full rounded border p-2"
          rows={3}
          value={basePrompt}
          onChange={(e) => setBasePrompt(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium">同時生成枚数</label>
          <select
            className="mt-1 w-full rounded border p-2"
            value={batchSize}
            onChange={(e) => setBatchSize(Number(e.target.value) as 1 | 2 | 4)}
          >
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={4}>4（推奨）</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">画像サイズ</label>
          <input className="mt-1 w-full rounded border p-2 bg-gray-100" value="370×320（固定）" readOnly />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button onClick={() => setSaved(true)}>保存</Button>
        {saved && <span className="text-sm text-green-700">保存しました</span>}
      </div>
      <div className="mt-4 border-t pt-4">
        <div className="mb-2 font-medium">検証しきい値（上級者向け）</div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="text-sm">最小余白（0.1=10%）
            <input type="number" step="0.01" min={0} max={0.5} className="mt-1 w-full rounded border p-2" value={vcfg.marginMin}
              onChange={(e)=>vcfg.set({ marginMin: Number(e.target.value) })} />
          </label>
          <label className="text-sm">中央ずれ許容（差）
            <input type="number" step="0.01" min={0} max={0.5} className="mt-1 w-full rounded border p-2" value={vcfg.centerDiffMax}
              onChange={(e)=>vcfg.set({ centerDiffMax: Number(e.target.value) })} />
          </label>
          <label className="text-sm">最小エッジ密度
            <input type="number" step="0.001" min={0} max={1} className="mt-1 w-full rounded border p-2" value={vcfg.edgeDensityMin}
              onChange={(e)=>vcfg.set({ edgeDensityMin: Number(e.target.value) })} />
          </label>
          <label className="text-sm">最小ストローク幅（px）
            <input type="number" step="1" min={0} max={20} className="mt-1 w-full rounded border p-2" value={vcfg.strokeWidthMinPx}
              onChange={(e)=>vcfg.set({ strokeWidthMinPx: Number(e.target.value) })} />
          </label>
          <label className="text-sm">容量上限（bytes）
            <input type="number" step="1024" min={0} className="mt-1 w-full rounded border p-2" value={vcfg.maxBytes}
              onChange={(e)=>vcfg.set({ maxBytes: Number(e.target.value) })} />
          </label>
        </div>
      </div>
    </div>
  )
}

