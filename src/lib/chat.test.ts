import { afterEach, describe, expect, it, vi } from 'vitest'

import { getApiFailure } from '@/lib/api'
import { streamChat } from '@/lib/chat'
import type { ChatRequest } from '@/types/api'

const REQUEST: ChatRequest = {
  messages: [{ role: 'user', content: 'Tim có mấy ngăn?' }],
  mode: 'guide',
  language: 'vi',
}

const sseResponse = (...chunks: string[]) =>
  new Response(
    new ReadableStream<Uint8Array>({
      start: (controller) => {
        chunks.forEach((chunk) => controller.enqueue(new TextEncoder().encode(chunk)))
        controller.close()
      },
    }),
    { headers: { 'Content-Type': 'text/event-stream' } },
  )

const readReply = async (response: Response) => {
  vi.stubGlobal('fetch', vi.fn(async () => response))
  const deltas: string[] = []
  await streamChat(REQUEST, { signal: new AbortController().signal, onDelta: (text) => deltas.push(text) })
  return deltas
}

const readFailureCode = async (response: Response) => {
  try {
    await readReply(response)
    return null
  } catch (error) {
    return getApiFailure(error)?.detail?.code ?? null
  }
}

describe('streamChat', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('passes deltas through in order, even when an event is split across chunks', async () => {
    const deltas = await readReply(
      sseResponse('event: delta\ndata: {"text": "Tim "}\n\nevent: del', 'ta\ndata: {"text": "có 4 ngăn."}\n\nevent: done\ndata: {}\n\n'),
    )

    expect(deltas).toEqual(['Tim ', 'có 4 ngăn.'])
  })

  it('treats a stream that ends without "done" as interrupted', async () => {
    expect(await readFailureCode(sseResponse('event: delta\ndata: {"text": "Tim "}\n\n'))).toBe('stream_interrupted')
  })

  it('surfaces an error event sent mid-stream', async () => {
    const response = sseResponse('event: delta\ndata: {"text": "Tim "}\n\nevent: error\ndata: {"code": "llm_unavailable"}\n\n')

    expect(await readFailureCode(response)).toBe('llm_unavailable')
  })

  it('reads the stable code from an HTTP error before the stream starts', async () => {
    const response = new Response(JSON.stringify({ detail: { code: 'empty_reply' } }), { status: 502 })

    expect(await readFailureCode(response)).toBe('empty_reply')
  })
})
