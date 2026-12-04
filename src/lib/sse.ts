export type SseEvent = {
  event: string
  data: string
}

const parseBlock = (block: string): SseEvent =>
  block.split('\n').reduce<SseEvent>(
    (event, line) => {
      const separator = line.indexOf(':')
      if (separator <= 0) return event
      const field = line.slice(0, separator)
      const value = line.slice(separator + 1).replace(/^ /, '')
      if (field === 'event') return { ...event, event: value }
      if (field === 'data') return { ...event, data: event.data ? `${event.data}\n${value}` : value }
      return event
    },
    { event: 'message', data: '' },
  )

// Network chunks can end mid-event, so the unfinished tail is returned to prefix the next chunk.
export const splitSseEvents = (buffer: string): { events: SseEvent[]; rest: string } => {
  const blocks = buffer.split('\n\n')
  const rest = blocks.pop() ?? ''
  return { events: blocks.filter((block) => block.trim()).map(parseBlock), rest }
}
