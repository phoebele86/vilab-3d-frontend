import { useEffect } from 'react'

import { useLabStore } from '@/stores/labStore'
import type { LabContext } from '@/types/api'

export const usePublishLabContext = (context: LabContext) => {
  useEffect(() => {
    useLabStore.getState().setContext(context)
  }, [context])

  useEffect(() => () => useLabStore.getState().setContext(null), [])
}
