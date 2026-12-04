import { describe, expect, it } from 'vitest'

import { splitSseEvents } from '@/lib/sse'

describe('splitSseEvents', () => {
  it('parses complete events and keeps the unfinished tail', () => {
    const { events, rest } = splitSseEvents('event: delta\ndata: {"text":"Tim"}\n\nevent: done\nda')

    expect(events).toEqual([{ event: 'delta', data: '{"text":"Tim"}' }])
    expect(rest).toBe('event: done\nda')
  })

  it('rebuilds an event split across two chunks', () => {
    const first = splitSseEvents('event: delta\ndata: {"te')
    const second = splitSseEvents(`${first.rest}xt":"4 ngăn"}\n\n`)

    expect(first.events).toEqual([])
    expect(second.events).toEqual([{ event: 'delta', data: '{"text":"4 ngăn"}' }])
    expect(second.rest).toBe('')
  })

  it('defaults the event name and joins multi-line data', () => {
    const { events } = splitSseEvents('data: a\ndata: b\n\n')

    expect(events).toEqual([{ event: 'message', data: 'a\nb' }])
  })
})
