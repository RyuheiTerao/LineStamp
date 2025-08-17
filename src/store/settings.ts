import { create } from 'zustand'

export interface SettingsState {
  basePrompt: string
  batchSize: 1 | 2 | 4
  setBasePrompt: (v: string) => void
  setBatchSize: (n: 1 | 2 | 4) => void
}

const defaultPrompt = 'cute chibi anime girl character, simple kawaii design'

export const useSettings = create<SettingsState>((set) => ({
  basePrompt: defaultPrompt,
  batchSize: 4,
  setBasePrompt: (v) => set({ basePrompt: v }),
  setBatchSize: (n) => set({ batchSize: n }),
}))
