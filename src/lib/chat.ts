import { API_BASE, createApiError, isRecord, readApiError } from '@/lib/api'
import { splitSseEvents } from '@/lib/sse'
import type { ChatRequest } from '@/types/api'

// Mirrors MAX_MESSAGE_CHARS in the backend chat service.
export const MAX_QUESTION_LENGTH = 1000

type StreamChatOptions = {
  signal: AbortSignal
  onDelta: (text: string) => void
}

const readField = (data: string, key: string) => {
  const payload: unknown = JSON.parse(data)
  const value = isRecord(payload) ? payload[key] : undefined
  return typeof value === 'string' ? value : ''
}

// POST with a streamed body, which EventSource cannot do, so the SSE stream is read by hand.
export const streamChat = async (request: ChatRequest, { signal, onDelta }: StreamChatOptions) => {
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
      if (event === 'delta') onDelta(readField(data, 'text'))
      if (event === 'done') isDone = true
      if (event === 'error') throw createApiError({ status: response.status, detail: { code: readField(data, 'code') } })
    }
    chunk = await reader.read()
  }
  // A stream that closes without "done" was cut off (proxy timeout, server restart), not finished.
  if (!isDone) throw createApiError({ status: response.status, detail: { code: 'stream_interrupted' } })
}
