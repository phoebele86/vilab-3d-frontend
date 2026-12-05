import { useEffect, useEffectEvent } from 'react'

import { useLabStore } from '@/stores/labStore'
import type { ChatAction } from '@/types/api'

export const useLabAction = (onAction: (action: ChatAction) => void) => {
  const handleAction = useEffectEvent(onAction)

  useEffect(
    () =>
      useLabStore.subscribe((state, previous) => {
        if (state.action && state.action !== previous.action) handleAction(state.action)
      }),
    [],
  )
}
