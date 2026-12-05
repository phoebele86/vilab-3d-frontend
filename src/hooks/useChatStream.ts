import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { getApiFailure } from '@/lib/api'
import { streamChat } from '@/lib/chat'
import { EMPTY_THREAD, useChatStore, type ChatFailure, type ChatMessage } from '@/stores/chatStore'
import { useLabStore } from '@/stores/labStore'
import type { ChatLanguage, ChatMode } from '@/types/api'

type UseChatStreamOptions = {
  lessonSlug: string
  modelKey: string
}

const toFailure = (error: unknown, mode: ChatMode): ChatFailure => {
  const detail = getApiFailure(error)?.detail
  if (typeof detail?.code === 'string') {
    return { code: detail.code, mode, model: typeof detail.model === 'string' ? detail.model : undefined }
  }
  return { code: error instanceof TypeError ? 'network' : 'generic', mode }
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
    const lab = useLabStore.getState()

    try {
      await streamChat(
        {
          messages: history,
          lesson_slug: lessonSlug,
          model_key: modelKey,
          mode,
          language: toLanguage(i18n.language),
          context: lab.context,
        },
        {
          signal: controller.signal,
          onDelta: (text) => store.appendToReply(lessonSlug, replyId, text),
          onSources: (sources) => store.setReplySources(lessonSlug, replyId, sources),
          onAction: lab.dispatchAction,
        },
      )
      store.finishReply(lessonSlug, replyId)
    } catch (error) {
      if (controller.signal.aborted) store.finishReply(lessonSlug, replyId)
      else store.failReply(lessonSlug, replyId, toFailure(error, mode))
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
