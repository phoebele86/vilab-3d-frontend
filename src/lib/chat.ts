import { API_BASE, createApiError, isRecord, readApiError } from '@/lib/api'
import { splitSseEvents } from '@/lib/sse'
import type { ChatAction, ChatRequest, ChatSource } from '@/types/api'

export const MAX_QUESTION_LENGTH = 1000

const ACTION_NAMES: ReadonlySet<string> = new Set<ChatAction['name']>(['highlight_structure', 'set_parameters'])

type StreamChatOptions = {
  signal: AbortSignal
  onDelta: (text: string) => void
  onSources: (sources: ChatSource[]) => void
  onAction: (action: ChatAction) => void
}

const readField = (data: string, key: string) => {
  const payload: unknown = JSON.parse(data)
  const value = isRecord(payload) ? payload[key] : undefined
  return typeof value === 'string' ? value : ''
}

const readSources = (data: string): ChatSource[] => {
  const payload: unknown = JSON.parse(data)
  return isRecord(payload) && Array.isArray(payload.sources) ? (payload.sources as ChatSource[]) : []
}

const readAction = (data: string): ChatAction | null => {
  const payload: unknown = JSON.parse(data)
  return isRecord(payload) && typeof payload.name === 'string' && ACTION_NAMES.has(payload.name)
    ? (payload as ChatAction)
    : null
}

export const streamChat = async (
  request: ChatRequest,
  { signal, onDelta, onSources, onAction }: StreamChatOptions,
) => {
  const response = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
    signal,
  })
  if (!response.ok || !response.body) throw await readApiError(response)

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
  let buffer = ''
  let isDone = false
  let chunk = await reader.read()
  while (!chunk.done) {
    const { events, rest } = splitSseEvents(buffer + chunk.value)
    buffer = rest
    for (const { event, data } of events) {
      if (event === 'sources') onSources(readSources(data))
      if (event === 'delta') onDelta(readField(data, 'text'))
      const action = event === 'action' ? readAction(data) : null
      if (action) onAction(action)
      if (event === 'done') isDone = true
      if (event === 'error') throw createApiError({ status: response.status, detail: { code: readField(data, 'code') } })
    }
    chunk = await reader.read()
  }
  if (!isDone) throw createApiError({ status: response.status, detail: { code: 'stream_interrupted' } })
}
