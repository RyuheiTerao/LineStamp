import { EMOTIONS } from '@/constants/emotions'

export function toMarkdownPrompts(basePrompt: string) {
  const lines: string[] = ['# LINEスタンプ生成用プロンプト', '', `ベース: ${basePrompt}`, '']
  for (const e of EMOTIONS) {
    lines.push(`## ${e.id}. ${e.name}`)
    lines.push('```')
    lines.push(e.prompt === 'TBD' ? `${basePrompt}` : e.prompt)
    lines.push('```', '')
  }
  return lines.join('\n')
}

