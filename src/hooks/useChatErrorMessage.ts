import { useTranslation } from 'react-i18next'

import { MAX_QUESTION_LENGTH } from '@/lib/chat'
import type { ChatFailure } from '@/stores/chatStore'

export const useChatErrorMessage = () => {
  const { t } = useTranslation()

  return ({ code, model }: Pick<ChatFailure, 'code' | 'model'>) => {
    switch (code) {
      case 'llm_unavailable':
        return t('chat.errors.llmUnavailable')
      case 'model_missing':
        return t('chat.errors.modelMissing', { model: model ?? '' })
      case 'message_too_long':
        return t('chat.errors.messageTooLong', { max: MAX_QUESTION_LENGTH })
      case 'unknown_lesson':
        return t('common.lessonNotFound')
      case 'empty_reply':
        return t('chat.errors.emptyReply')
      case 'stream_interrupted':
        return t('chat.errors.interrupted')
      case 'network':
        return t('chat.errors.network')
      default:
        return t('chat.errors.generic')
    }
  }
}
