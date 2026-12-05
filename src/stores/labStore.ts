import { create } from 'zustand'

import type { ChatAction, LabContext } from '@/types/api'

export type AsideTab = 'lab' | 'assistant'

type Aside = {
  tab: AsideTab
  hasOpenedAssistant: boolean
}

type LabState = {
  context: LabContext | null
  action: ChatAction | null
  aside: Aside
  setContext: (context: LabContext | null) => void
  dispatchAction: (action: ChatAction) => void
  selectAsideTab: (tab: AsideTab) => void
  resetAside: () => void
}

const INITIAL_ASIDE: Aside = { tab: 'lab', hasOpenedAssistant: false }

export const useLabStore = create<LabState>()((set) => ({
  context: null,
  action: null,
  aside: INITIAL_ASIDE,
  setContext: (context) => set({ context }),
  dispatchAction: (action) => set({ action }),
  selectAsideTab: (tab) =>
    set(({ aside }) => ({ aside: { tab, hasOpenedAssistant: aside.hasOpenedAssistant || tab === 'assistant' } })),
  resetAside: () => set({ aside: INITIAL_ASIDE }),
}))
