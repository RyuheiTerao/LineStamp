import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type LogLevel = 'info' | 'success' | 'warn' | 'error'
export type LogEntry = { id: string; ts: number; level: LogLevel; message: string; meta?: any }

interface LogState {
  items: LogEntry[]
  add: (entry: Omit<LogEntry, 'id' | 'ts'>) => void
  clear: () => void
}

export const useLogs = create<LogState>()(
  persist(
    (set) => ({
      items: [],
      add: (entry) =>
        set((s) => ({ items: [...s.items, { ...entry, id: crypto.randomUUID(), ts: Date.now() }] })),
      clear: () => set({ items: [] }),
    }),
    { name: 'logs-store' }
  )
)
