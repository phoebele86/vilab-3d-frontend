import { useTranslation } from 'react-i18next'

import { MAX_QUESTION_LENGTH } from '@/lib/chat'

// Maps the backend's stable chat error codes (plus client-side "network") to localized messages.
export const useChatErrorMessage = () => {
  const { t } = useTranslation()

  return (code: string) => {
    switch (code) {
      case 'llm_unavailable':
        return t('chat.errors.llmUnavailable')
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
