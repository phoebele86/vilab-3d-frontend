import { create } from 'zustand'

import type { ChatMode, ChatSource, ChatTurn } from '@/types/api'

export type ChatMessage = ChatTurn & {
  id: string
  mode?: ChatMode
  sources?: ChatSource[]
}

export type ChatFailure = {
  code: string
  mode: ChatMode
  model?: string
}

export type ChatThread = {
  messages: ChatMessage[]
  controller: AbortController | null
  failure: ChatFailure | null
}

type ChatState = {
  threads: Record<string, ChatThread>
  addMessage: (threadKey: string, message: ChatMessage) => void
  startReply: (threadKey: string, reply: ChatMessage, controller: AbortController) => void
  appendToReply: (threadKey: string, replyId: string, text: string) => void
  setReplySources: (threadKey: string, replyId: string, sources: ChatSource[]) => void
  finishReply: (threadKey: string, replyId: string) => void
  failReply: (threadKey: string, replyId: string, failure: ChatFailure) => void
}

export const EMPTY_THREAD: ChatThread = { messages: [], controller: null, failure: null }

export const useChatStore = create<ChatState>()((set) => {
  const updateThread = (threadKey: string, update: (thread: ChatThread) => ChatThread) =>
    set(({ threads }) => ({ threads: { ...threads, [threadKey]: update(threads[threadKey] ?? EMPTY_THREAD) } }))
  const updateReply = (threadKey: string, replyId: string, update: (reply: ChatMessage) => ChatMessage) =>
    updateThread(threadKey, (thread) => ({
      ...thread,
      messages: thread.messages.map((message) => (message.id === replyId ? update(message) : message)),
    }))

  return {
    threads: {},
    addMessage: (threadKey, message) =>
      updateThread(threadKey, (thread) => ({ ...thread, messages: [...thread.messages, message], failure: null })),
    startReply: (threadKey, reply, controller) =>
      updateThread(threadKey, (thread) => ({
        messages: [...thread.messages, reply],
        controller,
        failure: null,
      })),
    appendToReply: (threadKey, replyId, text) =>
      updateReply(threadKey, replyId, (reply) => ({ ...reply, content: reply.content + text })),
    setReplySources: (threadKey, replyId, sources) =>
      updateReply(threadKey, replyId, (reply) => ({ ...reply, sources })),
    finishReply: (threadKey, replyId) =>
      updateThread(threadKey, (thread) => ({
        ...thread,
        messages: thread.messages.filter(({ id, content }) => id !== replyId || content),
        controller: null,
      })),
    failReply: (threadKey, replyId, failure) =>
      updateThread(threadKey, (thread) => ({
        messages: thread.messages.filter(({ id }) => id !== replyId),
        controller: null,
        failure,
      })),
  }
})
