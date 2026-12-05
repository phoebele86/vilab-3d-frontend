import 'katex/dist/katex.min.css'

import { memo } from 'react'
import ReactMarkdown from 'react-markdown'
import { useTranslation } from 'react-i18next'
import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'

import { useLocalizedText } from '@/hooks/useLocalizedText'
import type { ChatMessage } from '@/stores/chatStore'
import type { ChatSource } from '@/types/api'

type ChatBubbleProps = {
  message: Pick<ChatMessage, 'role' | 'content' | 'sources'>
}

type SourceListProps = {
  sources: ChatSource[]
}

const REMARK_PLUGINS = [remarkMath]
const REHYPE_PLUGINS = [rehypeKatex]

const SourceList = ({ sources }: SourceListProps) => {
  const { t } = useTranslation()
  const localize = useLocalizedText()

  return (
    <div className="mt-2 border-t border-grid pt-2 text-sm text-ink-soft">
      <p className="m-0 font-semibold">{t('chat.sources')}</p>
      <ol className="m-0 list-none space-y-0.5 pl-0">
        {sources.map(({ number, grade, lesson_no, lesson_title, heading }) => (
          <li key={number}>
            [{number}] {t('common.lessonLabel', { grade, lessonNo: lesson_no, title: localize(lesson_title) })} –{' '}
            {heading}
          </li>
        ))}
      </ol>
    </div>
  )
}

const ChatBubbleContent = ({ message }: ChatBubbleProps) => {
  const { t } = useTranslation()

  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <p className="m-0 max-w-[85%] rounded-2xl rounded-br-sm bg-purple-ink px-3.5 py-2 whitespace-pre-wrap text-white">
          {message.content}
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-[95%] rounded-2xl rounded-bl-sm border border-grid-strong bg-white px-3.5 py-2.5 shadow-sm">
      {message.content ? (
        <div className="chat-markdown leading-relaxed text-ink">
          <ReactMarkdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={REHYPE_PLUGINS}>
            {message.content}
          </ReactMarkdown>
        </div>
      ) : (
        <p className="m-0 animate-pulse text-ink-soft">{t('chat.thinking')}</p>
      )}
      {message.sources && message.sources.length > 0 && <SourceList sources={message.sources} />}
    </div>
  )
}

export const ChatBubble = memo(ChatBubbleContent)
