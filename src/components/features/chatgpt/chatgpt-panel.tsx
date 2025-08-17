'use client'
import { Button } from '@/components/ui/button'
import { useSettings } from '@/store/settings'
import { toMarkdownPrompts } from '@/lib/prompt/export'

export function ChatGptPanel() {
  const { basePrompt } = useSettings()
  const md = toMarkdownPrompts(basePrompt)
  const copy = async () => {
    await navigator.clipboard.writeText(md)
    alert('Markdownをコピーしました')
  }
  const openGpt = () => {
    window.open('https://chat.openai.com', '_blank')
  }
  return (
    <div className="rounded-md border bg-white p-4 space-y-2">
      <div className="flex gap-2">
        <Button onClick={copy}>Markdownをコピー</Button>
        <Button variant="secondary" onClick={openGpt}>
          ChatGPTを開く
        </Button>
      </div>
      <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded bg-gray-50 p-2 text-xs">
        {md}
      </pre>
    </div>
  )
}

