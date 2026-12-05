import { beforeEach, describe, expect, it } from 'vitest'

import { useLabStore } from '@/stores/labStore'

describe('labStore aside', () => {
  beforeEach(() => useLabStore.getState().resetAside())

  it('remembers that the assistant was opened after switching back to the lab tab', () => {
    const { selectAsideTab } = useLabStore.getState()

    selectAsideTab('assistant')
    selectAsideTab('lab')

    expect(useLabStore.getState().aside).toEqual({ tab: 'lab', hasOpenedAssistant: true })
  })

  it('starts a new lesson on the lab tab with the assistant not yet loaded', () => {
    useLabStore.getState().selectAsideTab('assistant')
    useLabStore.getState().resetAside()

    expect(useLabStore.getState().aside).toEqual({ tab: 'lab', hasOpenedAssistant: false })
  })
})
