type Controller = ReadableStreamDefaultController<Uint8Array>

const channels = new Map<string, Set<Controller>>()

export function addListener(channel: string, c: Controller) {
  if (!channels.has(channel)) channels.set(channel, new Set())
  channels.get(channel)!.add(c)
}

export function removeListener(channel: string, c: Controller) {
  channels.get(channel)?.delete(c)
}

export function broadcast(channel: string, event: string, data: any) {
  const set = channels.get(channel)
  if (!set || set.size === 0) return
  const encoder = new TextEncoder()
  const chunk = `event: ${event}\n` + `data: ${JSON.stringify(data)}\n\n`
  const buf = encoder.encode(chunk)
  for (const c of set) c.enqueue(buf)
}
