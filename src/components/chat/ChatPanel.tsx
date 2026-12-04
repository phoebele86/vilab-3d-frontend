import { SendOutlined } from '@ant-design/icons'
import { Alert, Button, Input } from 'antd'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { ChatBubble } from '@/components/chat/ChatBubble'
import { useChatErrorMessage } from '@/hooks/useChatErrorMessage'
import { useChatStream } from '@/hooks/useChatStream'
import { MAX_QUESTION_LENGTH } from '@/lib/chat'

type ChatPanelProps = {
  lessonSlug: string
  modelKey: string
}

export const ChatPanel = ({ lessonSlug, modelKey }: ChatPanelProps) => {
  const { t } = useTranslation()
  const getErrorMessage = useChatErrorMessage()
  const { messages, isStreaming, failure, send, showSolution, retry, stop } = useChatStream({ lessonSlug, modelKey })
  const [draft, setDraft] = useState('')
  const listRef = useRef<HTMLDivElement>(null)
  const lastMessage = messages.at(-1)
  const canShowSolution = !isStreaming && lastMessage?.role === 'assistant' && lastMessage.mode === 'guide'

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, failure])

  const submit = () => {
    const question = draft.trim()
    if (!question || isStreaming) return
    send(question)
    setDraft('')
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit()
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-b border-grid-strong px-5 pt-4 pb-3 lg:px-6">
        <h2 className="m-0 text-lg font-bold text-purple-ink">{t('chat.title')}</h2>
        <p className="mt-1 mb-0 text-sm text-ink-soft">{t('chat.disclaimer')}</p>
      </div>

      <div
        ref={listRef}
        role="log"
        aria-busy={isStreaming}
        aria-label={t('chat.title')}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-4 lg:px-6"
      >
        {messages.length === 0 && <ChatBubble message={{ role: 'assistant', content: t('chat.greeting') }} />}
        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
        {canShowSolution && (
          <Button size="small" onClick={showSolution}>
            {t('chat.showSolution')}
          </Button>
        )}
        {failure && (
          <Alert
            type="error"
            showIcon
            title={getErrorMessage(failure.code)}
            action={
              <Button size="small" onClick={retry}>
                {t('chat.retry')}
              </Button>
            }
          />
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-grid-strong bg-paper px-5 py-3 lg:px-6">
        <Input.TextArea
          value={draft}
          onChange={({ target }) => setDraft(target.value)}
          onPressEnter={(event) => {
            if (event.shiftKey || event.nativeEvent.isComposing) return
            event.preventDefault()
            submit()
          }}
          autoSize={{ minRows: 1, maxRows: 4 }}
          maxLength={MAX_QUESTION_LENGTH}
          placeholder={t('chat.placeholder')}
          aria-label={t('chat.inputLabel')}
        />
        {isStreaming ? (
          <Button onClick={stop}>{t('chat.stop')}</Button>
        ) : (
          <Button type="primary" htmlType="submit" icon={<SendOutlined />} disabled={!draft.trim()}>
            {t('chat.send')}
          </Button>
        )}
      </form>
    </div>
  )
}
