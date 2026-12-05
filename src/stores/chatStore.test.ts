import { beforeEach, describe, expect, it } from 'vitest'

import { EMPTY_THREAD, useChatStore } from '@/stores/chatStore'

const QUESTION = { id: 'q1', role: 'user' as const, content: 'Tim có mấy ngăn?' }
const REPLY = { id: 'r1', role: 'assistant' as const, content: '', mode: 'guide' as const }

const thread = (key: string) => useChatStore.getState().threads[key] ?? EMPTY_THREAD

describe('chatStore', () => {
  beforeEach(() => useChatStore.setState({ threads: {} }))

  it('keeps the controller on the thread while a reply streams, so a remounted panel can still stop it', () => {
    const controller = new AbortController()
    const store = useChatStore.getState()

    store.addMessage('8-biology-33', QUESTION)
    store.startReply('8-biology-33', REPLY, controller)
    store.appendToReply('8-biology-33', 'r1', 'Bốn ngăn.')

    expect(thread('8-biology-33').controller).toBe(controller)
    store.finishReply('8-biology-33', 'r1')
    expect(thread('8-biology-33').controller).toBeNull()
    expect(thread('8-biology-33').messages.map(({ content }) => content)).toEqual(['Tim có mấy ngăn?', 'Bốn ngăn.'])
  })

  it('drops an empty reply when it is stopped before any text arrives', () => {
    const store = useChatStore.getState()

    store.startReply('8-biology-33', REPLY, new AbortController())
    store.finishReply('8-biology-33', 'r1')

    expect(thread('8-biology-33').messages).toEqual([])
  })

  it('records the failure and clears the controller without touching other lessons', () => {
    const store = useChatStore.getState()
    const otherController = new AbortController()

    store.startReply('9-physics-8', { ...REPLY, id: 'r2' }, otherController)
    store.startReply('8-biology-33', REPLY, new AbortController())
    store.failReply('8-biology-33', 'r1', { code: 'model_missing', mode: 'guide', model: 'bge-m3' })

    expect(thread('8-biology-33')).toMatchObject({ controller: null, failure: { code: 'model_missing' } })
    expect(thread('9-physics-8').controller).toBe(otherController)
  })
})
