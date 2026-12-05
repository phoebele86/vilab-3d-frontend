import { create } from 'zustand'

import type { ChatAction, LabContext } from '@/types/api'

type LabState = {
  context: LabContext | null
  action: ChatAction | null
  setContext: (context: LabContext | null) => void
  dispatchAction: (action: ChatAction) => void
}

export const useLabStore = create<LabState>()((set) => ({
  context: null,
  action: null,
  setContext: (context) => set({ context }),
  dispatchAction: (action) => set({ action }),
}))
