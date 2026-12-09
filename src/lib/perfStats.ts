export type FrameSummary = {
  averageFps: number
  onePercentLowFps: number
  frameCount: number
}

export type ModelDownload = {
  file: string
  sizeKb: number | null
  downloadMs: number
}

const roundTo = (value: number, digits: number) => Math.round(value * 10 ** digits) / 10 ** digits

const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length

export const summarizeFrames = (frameTimesMs: number[]): FrameSummary | null => {
  if (frameTimesMs.length === 0) return null
  const slowestFirst = [...frameTimesMs].sort((a, b) => b - a)
  const worstFrames = slowestFirst.slice(0, Math.max(1, Math.floor(frameTimesMs.length / 100)))
  return {
    averageFps: roundTo(1000 / average(frameTimesMs), 1),
    onePercentLowFps: roundTo(1000 / average(worstFrames), 1),
    frameCount: frameTimesMs.length,
  }
}

export const toModelDownloads = (entries: Pick<PerformanceResourceTiming, 'name' | 'transferSize' | 'encodedBodySize' | 'duration'>[]): ModelDownload[] =>
  entries
    .filter(({ name }) => new URL(name, 'http://localhost').pathname.endsWith('.glb'))
    .map(({ name, transferSize, encodedBodySize, duration }) => {
      const bytes = encodedBodySize || transferSize
      return {
        file: new URL(name, 'http://localhost').pathname.split('/').slice(-2).join('/'),
        sizeKb: bytes ? roundTo(bytes / 1024, 1) : null,
        downloadMs: Math.round(duration),
      }
    })
