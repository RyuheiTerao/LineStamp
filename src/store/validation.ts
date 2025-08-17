import { create } from 'zustand'

export type ValidationConfig = {
  marginMin: number
  centerDiffMax: number
  edgeDensityMin: number
  strokeWidthMinPx: number
  maxBytes: number
  set: (patch: Partial<ValidationConfig>) => void
}

export const useValidationConfig = create<ValidationConfig>((set) => ({
  marginMin: 0.1,
  centerDiffMax: 0.12,
  edgeDensityMin: 0.01,
  strokeWidthMinPx: 3,
  maxBytes: 1_048_576,
  set: (patch) => set((s) => ({ ...s, ...patch })),
}))
