import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { getApiFailure } from '@/lib/api'
import { streamChat } from '@/lib/chat'
import { EMPTY_THREAD, useChatStore, type ChatMessage } from '@/stores/chatStore'
import type { ChatLanguage, ChatMode } from '@/types/api'

type UseChatStreamOptions = {
  lessonSlug: string
  modelKey: string
}

const toErrorCode = (error: unknown) => {
  const code = getApiFailure(error)?.detail?.code
  if (typeof code === 'string') return code
  // fetch rejects with a TypeError when the server cannot be reached at all.
  return error instanceof TypeError ? 'network' : 'generic'
}

const toLanguage = (language: string): ChatLanguage => (language.startsWith('en') ? 'en' : 'vi')

export const useChatStream = ({ lessonSlug, modelKey }: UseChatStreamOptions) => {
  const { t, i18n } = useTranslation()
  const thread = useChatStore((state) => state.threads[lessonSlug] ?? EMPTY_THREAD)
  const controllerRef = useRef<AbortController | null>(null)

  useEffect(() => () => controllerRef.current?.abort(), [])

  const requestReply = async (mode: ChatMode) => {
    const store = useChatStore.getState()
    const history = (store.threads[lessonSlug] ?? EMPTY_THREAD).messages
      .filter(({ content }) => content)
      .map(({ role, content }) => ({ role, content }))
    const replyId = crypto.randomUUID()
    const controller = new AbortController()
    controllerRef.current = controller
    store.startReply(lessonSlug, { id: replyId, role: 'assistant', content: '', mode })

    try {
      await streamChat(
        { messages: history, lesson_slug: lessonSlug, model_key: modelKey, mode, language: toLanguage(i18n.language) },
        { signal: controller.signal, onDelta: (text) => store.appendToReply(lessonSlug, replyId, text) },
      )
      store.finishReply(lessonSlug, replyId)
    } catch (error) {
      if (controller.signal.aborted) store.finishReply(lessonSlug, replyId)
      else store.failReply(lessonSlug, replyId, { code: toErrorCode(error), mode })
    }
  }

  const ask = (content: string, mode: ChatMode) => {
    const message: ChatMessage = { id: crypto.randomUUID(), role: 'user', content }
    useChatStore.getState().addMessage(lessonSlug, message)
    void requestReply(mode)
  }

  return {
    ...thread,
    send: (content: string) => ask(content, 'guide'),
    showSolution: () => ask(t('chat.solutionRequest'), 'solution'),
    retry: () => {
      if (thread.failure) void requestReply(thread.failure.mode)
    },
    stop: () => controllerRef.current?.abort(),
  }
}
