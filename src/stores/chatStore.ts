import { create } from 'zustand'

import type { ChatMode, ChatTurn } from '@/types/api'

export type ChatMessage = ChatTurn & {
  id: string
  // Set on assistant replies so the panel knows whether "show solution" still makes sense.
  mode?: ChatMode
}

export type ChatFailure = {
  code: string
  mode: ChatMode
}

export type ChatThread = {
  messages: ChatMessage[]
  isStreaming: boolean
  failure: ChatFailure | null
}

type ChatState = {
  threads: Record<string, ChatThread>
  addMessage: (threadKey: string, message: ChatMessage) => void
  startReply: (threadKey: string, reply: ChatMessage) => void
  appendToReply: (threadKey: string, replyId: string, text: string) => void
  finishReply: (threadKey: string, replyId: string) => void
  failReply: (threadKey: string, replyId: string, failure: ChatFailure) => void
}

export const EMPTY_THREAD: ChatThread = { messages: [], isStreaming: false, failure: null }

// Threads live in memory only: the first version is anonymous, so a reload starts a fresh chat.
export const useChatStore = create<ChatState>()((set) => {
  const updateThread = (threadKey: string, update: (thread: ChatThread) => ChatThread) =>
    set(({ threads }) => ({ threads: { ...threads, [threadKey]: update(threads[threadKey] ?? EMPTY_THREAD) } }))

  return {
    threads: {},
    addMessage: (threadKey, message) =>
      updateThread(threadKey, (thread) => ({ ...thread, messages: [...thread.messages, message], failure: null })),
    startReply: (threadKey, reply) =>
      updateThread(threadKey, (thread) => ({
        messages: [...thread.messages, reply],
        isStreaming: true,
        failure: null,
      })),
    appendToReply: (threadKey, replyId, text) =>
      updateThread(threadKey, (thread) => ({
        ...thread,
        messages: thread.messages.map((message) =>
          message.id === replyId ? { ...message, content: message.content + text } : message,
        ),
      })),
    finishReply: (threadKey, replyId) =>
      updateThread(threadKey, (thread) => ({
        ...thread,
        messages: thread.messages.filter(({ id, content }) => id !== replyId || content),
        isStreaming: false,
      })),
    failReply: (threadKey, replyId, failure) =>
      updateThread(threadKey, (thread) => ({
        messages: thread.messages.filter(({ id }) => id !== replyId),
        isStreaming: false,
        failure,
      })),
  }
})
