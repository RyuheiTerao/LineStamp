'use client'
import { SettingsPanel } from '@/components/features/settings/settings-panel'
import { BatchController } from '@/components/features/batch/batch-controller'
import { ChatGptPanel } from '@/components/features/chatgpt/chatgpt-panel'
import { LogPanel } from '@/components/features/logs/log-panel'
import { SplitPanel } from '@/components/features/split/split-panel'
import { ServerProgress } from '@/components/features/progress/server-progress'

export default function Page() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold mb-2">基本設定</h1>
        <div className="card-surface p-4">
          <SettingsPanel />
        </div>
      </section>
      <section>
        <h2 className="section-title">自動生成</h2>
        <div className="card-surface p-4">
          <BatchController />
        </div>
      </section>
      <section>
        <h2 className="section-title">ChatGPT連携モード</h2>
        <div className="card-surface p-4">
          <ChatGptPanel />
        </div>
      </section>
      <section>
        <h2 className="section-title">分割と検証</h2>
        <div className="card-surface p-4">
          <SplitPanel />
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">サーバー進捗（SSEデモ）</h2>
        <ServerProgress />
      </section>
      <section>
        <h2 className="section-title">ログ</h2>
        <div className="card-surface p-4">
          <LogPanel />
        </div>
      </section>
    </div>
  )
}
