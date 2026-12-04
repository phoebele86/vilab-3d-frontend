import 'katex/dist/katex.min.css'

import { memo } from 'react'
import ReactMarkdown from 'react-markdown'
import { useTranslation } from 'react-i18next'
import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'

import type { ChatMessage } from '@/stores/chatStore'

type ChatBubbleProps = {
  message: Pick<ChatMessage, 'role' | 'content'>
}

const REMARK_PLUGINS = [remarkMath]
const REHYPE_PLUGINS = [rehypeKatex]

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
        // react-markdown skips raw HTML, so model output cannot inject markup.
        <div className="chat-markdown leading-relaxed text-ink">
          <ReactMarkdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={REHYPE_PLUGINS}>
            {message.content}
          </ReactMarkdown>
        </div>
      ) : (
        <p className="m-0 animate-pulse text-ink-soft">{t('chat.thinking')}</p>
      )}
    </div>
  )
}

// Streaming replaces only the growing reply, so memo stops older bubbles from re-running Markdown and KaTeX.
export const ChatBubble = memo(ChatBubbleContent)
