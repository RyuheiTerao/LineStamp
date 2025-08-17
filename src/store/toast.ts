import { create } from 'zustand'

export type ToastType = 'info' | 'success' | 'error'
export type Toast = { id: string; type: ToastType; message: string }

interface ToastState {
  items: Toast[]
  show: (type: ToastType, message: string) => void
  dismiss: (id: string) => void
}

export const useToast = create<ToastState>((set) => ({
  items: [],
  show: (type, message) =>
    set((s) => ({ items: [...s.items, { id: crypto.randomUUID(), type, message }] })),
  dismiss: (id) => set((s) => ({ items: s.items.filter((t) => t.id !== id) })),
}))

