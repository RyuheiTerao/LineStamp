'use client'
import { Button } from '@/components/ui/button'
import { useSettings } from '@/store/settings'
import { useState } from 'react'
import { zipAndDownload } from '@/lib/download/zip'
import { useLogs } from '@/store/logs'
import { useToast } from '@/store/toast'
import { classifyError } from '@/lib/errors'
import { EMOTIONS } from '@/constants/emotions'
import { validateLineSpec } from '@/lib/image/validate'
import { useValidationConfig } from '@/store/validation'

type Progress = {
  current: number
  total: number
  batch: number
  ofBatches: number
  status: 'idle' | 'running' | 'paused' | 'done' | 'error'
  error?: string
  etaSec?: number
  currentEmotion?: string
}

const TOTAL = 40

export function BatchController() {
  const { basePrompt } = useSettings()
  const [progress, setProgress] = useState<Progress>({
    current: 0,
    total: TOTAL,
    batch: 0,
    ofBatches: TOTAL / 4,
    status: 'idle',
  })
  const [images, setImages] = useState<string[]>([])
  const [paused, setPaused] = useState(false)
  const [currentBatchIndex, setCurrentBatchIndex] = useState(0)
  const logs = useLogs()
  const toast = useToast()
  const startedAtRef = useState<number | null>(null)
  const vcfg = useValidationConfig()

  async function runFrom(startAt = 0) {
    setProgress((p) => ({ ...p, status: 'running' }))
    const batches = Math.ceil(TOTAL / 4)
    if (!startedAtRef[0]) startedAtRef[1](Date.now())
    for (let b = startAt; b < batches; b++) {
      if (paused) break
      setCurrentBatchIndex(b)
      const idx = b * 4
      const emotion = EMOTIONS[idx]?.name ?? 'N/A'
      setProgress((p) => ({ ...p, batch: b + 1, currentEmotion: emotion }))
      const ok = await runBatch(b)
      if (!ok) return // エラー時は停止してユーザー操作待ち
    }
    setProgress((p) => ({ ...p, status: 'done', etaSec: 0 }))
    // 40枚完了時に自動ZIP
    if (images.length >= TOTAL) {
      autoZip()
    }
  }

  async function runBatch(b: number) {
    // EMOTIONS に沿って4件/バッチで進行（自動生成は4×10固定）
    const startIdx = b * 4
    const prompts = Array.from({ length: 4 }, (_, i) => EMOTIONS[startIdx + i]?.prompt || basePrompt)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompts }),
      }).then(async (r) => {
        if (!r.ok) throw new Error(`API ${r.status}`)
        return r.json()
      })
      const imgs: string[] = res.images?.map((x: any) => x.dataUrl) ?? []
      // 検証（サイズ 370x320）
      const pass: string[] = []
      let warnCount = 0
      for (const dataUrl of imgs) {
        const img = new Image()
        await new Promise<void>((resolve) => {
          img.onload = () => resolve()
          img.src = dataUrl
        })
        const result = validateLineSpec(img, dataUrl, {
          marginMin: vcfg.marginMin,
          centerDiffMax: vcfg.centerDiffMax,
          edgeDensityMin: vcfg.edgeDensityMin,
          strokeWidthMinPx: vcfg.strokeWidthMinPx,
          maxBytes: vcfg.maxBytes,
        })
        if (!result.ok) {
          logs.add({ level: 'warn', message: `検証警告: ${result.issues.join(', ')}` })
          warnCount += result.issues.length
        }
        pass.push(dataUrl)
      }
      let completed = 0
      setImages((prev) => [...prev, ...pass])
      setProgress((p) => {
        const done = Math.min(p.current + pass.length, TOTAL)
        completed = done
        const elapsed = startedAtRef[0] ? (Date.now() - (startedAtRef[0] as number)) / 1000 : 0
        const rate = done > 0 ? elapsed / done : 0
        const remain = done < p.total ? Math.max(0, Math.round(rate * (p.total - done))) : 0
        return { ...p, current: done, etaSec: remain }
      })
      if (completed >= TOTAL) {
        logs.add({ level: 'success', message: '40枚すべて完了。自動ZIPを開始します。' })
        toast.show('success', '40枚完了。ZIPを作成します。')
        autoZip()
      }
      logs.add({ level: 'success', message: `バッチ#${b + 1} 成功（${imgs.length}件）` })
      if (warnCount > 0) toast.show('info', `検証警告 ${warnCount}件`)
      else toast.show('success', `バッチ#${b + 1} 完了`)
      return true
    } catch (e: any) {
      const info = classifyError(e)
      setProgress((p) => ({ ...p, status: 'error', error: info.message }))
      logs.add({ level: 'error', message: `バッチ#${b + 1} 失敗: ${info.message}` })
      toast.show('error', `失敗: ${info.message}`)
      return false
    }
  }

  async function autoZip() {
    try {
      // 1MB超過の事前警告（Blob実サイズ）
      const blobs = await Promise.all(
        images.map((u) => fetch(u).then((r) => r.blob()).catch(() => null))
      )
      const overs = blobs
        .map((b, i) => ({ i, size: b ? b.size : 0 }))
        .filter((x) => x.size > 1_048_576)
      let toZip = images
      if (overs.length) {
        logs.add({ level: 'warn', message: `${overs.length}件が1MB超過です（ZIP前・実測）` })
        toast.show('info', `${overs.length}件が1MB超過です。最適化を適用します。`)
        try {
          const res = await fetch('/api/optimize', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ images }),
          }).then((r) => r.json())
          if (Array.isArray(res.images) && res.images.length === images.length) {
            toZip = res.images as string[]
            setImages(toZip)
            logs.add({ level: 'success', message: 'PNG最適化を適用しました' })
          }
        } catch (e: any) {
          logs.add({ level: 'warn', message: `最適化に失敗: ${String(e?.message ?? e)}` })
        }
      }
      const files = toZip.map((dataUrl, i) => {
        const emotion = EMOTIONS[i]?.name || '未定義'
        const safe = emotion.replace(/[^\p{L}\p{N}_-]+/gu, '') || 'NA'
        return { name: `LINE_Stamp_${String(i + 1).padStart(2, '0')}_${safe}.png`, dataUrl }
      })
      const now = new Date()
      const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
        now.getDate()
      ).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(
        now.getMinutes()
      ).padStart(2, '0')}`
      zipAndDownload(files, `line-stamps_${stamp}`)
    } catch (e: any) {
      logs.add({ level: 'error', message: `ZIP作成に失敗: ${String(e?.message ?? e)}` })
      toast.show('error', 'ZIPダウンロードに失敗しました。手動で保存してください。')
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Button onClick={() => { 
          setImages([]); 
          setProgress((p) => ({ ...p, current: 0, batch: 0 })); 
          logs.add({ level: 'info', message: '生成を開始しました（40枚）。ZIPは完了時に自動作成します。' })
          toast.show('info', '生成開始：完了時にZIPを自動作成します')
          runFrom(0) 
        }} disabled={progress.status === 'running'}>
          生成開始（{TOTAL}枚）
        </Button>
        <Button
          variant="secondary"
          onClick={() => setPaused((x) => !x)}
          disabled={progress.status !== 'running'}
        >
          {paused ? '再開' : '一時停止'}
        </Button>
        {progress.status === 'error' && (
          <>
            <Button onClick={() => runBatch(currentBatchIndex)}>バッチ再試行</Button>
            <Button variant="secondary" onClick={() => runFrom(currentBatchIndex + 1)}>
              このバッチをスキップ
            </Button>
          </>
        )}
        <Button variant="secondary" onClick={autoZip} disabled={images.length === 0}>
          ZIPダウンロード
        </Button>
      </div>
      <div className="text-xs text-gray-500">
        注: 自動生成は4×10（40枚）固定で実行され、設定の「同時生成枚数」には連動しません。ブラウザの連続ダウンロード許可が必要な場合があります。
      </div>
      <div className="h-3 w-full rounded bg-gray-200">
        <div
          className="h-3 rounded bg-blue-600"
          style={{ width: `${(progress.current / progress.total) * 100}%` }}
        />
      </div>
      <div className="text-sm text-gray-600">
        進捗 {progress.current}/{progress.total} バッチ {progress.batch}/{progress.ofBatches}
        {progress.currentEmotion && (
          <span className="ml-2">感情: {progress.currentEmotion}</span>
        )}
        {typeof progress.etaSec === 'number' && progress.status === 'running' && (
          <span className="ml-2">ETA: {progress.etaSec}s</span>
        )}
      </div>
      {progress.error && <div className="text-sm text-red-600">{progress.error}</div>}
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="w-full rounded border bg-white" key={i} src={src} alt={`img-${i}`} />
        ))}
      </div>
    </div>
  )
}
