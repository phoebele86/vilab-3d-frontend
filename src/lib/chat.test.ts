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
  const received: string[] = []
  await streamChat(REQUEST, {
    signal: new AbortController().signal,
    onDelta: (text) => received.push(text),
    onSources: (sources) => received.push(`sources:${sources.map(({ number }) => number).join(',')}`),
    onAction: (action) => received.push(`action:${action.name}`),
  })
  return received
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

  it('hands over the sources before the first delta', async () => {
    const source = { number: 1, lesson_slug: '8-biology-33', lesson_title: { vi: 'Máu' }, grade: 8, lesson_no: 33, heading: 'Tim' }
    const received = await readReply(
      sseResponse(
        `event: sources\ndata: ${JSON.stringify({ sources: [source] })}\n\n`,
        'event: delta\ndata: {"text": "Bốn ngăn [1]."}\n\nevent: done\ndata: {}\n\n',
      ),
    )

    expect(received).toEqual(['sources:1', 'Bốn ngăn [1].'])
  })

  it('passes known actions on and skips ones this client does not understand', async () => {
    const received = await readReply(
      sseResponse(
        'event: action\ndata: {"name": "highlight_structure", "node": "left-ventricle"}\n\n',
        'event: action\ndata: {"name": "explode_everything"}\n\n',
        'event: delta\ndata: {"text": "Đây là tâm thất trái."}\n\nevent: done\ndata: {}\n\n',
      ),
    )

    expect(received).toEqual(['action:highlight_structure', 'Đây là tâm thất trái.'])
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
