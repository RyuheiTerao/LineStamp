export type ErrorType = 'network' | 'timeout' | 'api' | 'unknown'

export function classifyError(e: any): { type: ErrorType; message: string } {
  if (!e) return { type: 'unknown', message: '不明なエラー' }
  const msg = String(e.message ?? e)
  if (/timeout/i.test(msg) || e?.name === 'AbortError') return { type: 'timeout', message: 'タイムアウト' }
  if (/Network|Failed to fetch/i.test(msg)) return { type: 'network', message: 'ネットワークエラー' }
  if (/4\d\d|5\d\d|api/i.test(msg)) return { type: 'api', message: msg }
  return { type: 'unknown', message: msg }
}

