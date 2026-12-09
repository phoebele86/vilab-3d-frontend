import { describe, expect, it } from 'vitest'

import { summarizeFrames, toModelDownloads } from '@/lib/perfStats'

describe('summarizeFrames', () => {
  it('returns nothing before any frame is recorded', () => {
    expect(summarizeFrames([])).toBeNull()
  })

  it('averages the frame rate over the whole window', () => {
    expect(summarizeFrames(Array(120).fill(1000 / 60))).toEqual({ averageFps: 60, onePercentLowFps: 60, frameCount: 120 })
  })

  it('reports the 1% low from the slowest frames, so a few stutters show up', () => {
    const frames = [...Array(198).fill(10), 50, 50]

    const summary = summarizeFrames(frames)

    expect(summary?.onePercentLowFps).toBe(20)
    expect(summary?.averageFps).toBeCloseTo(1000 / 10.4, 1)
  })
})

describe('toModelDownloads', () => {
  it('keeps only GLB files and reports their size and download time', () => {
    const downloads = toModelDownloads([
      { name: 'http://localhost:5173/api/assets/biology/heart.glb', transferSize: 0, encodedBodySize: 411060, duration: 182.4 },
      { name: 'http://localhost:5173/api/v1/lessons/8-biology-33', transferSize: 900, encodedBodySize: 800, duration: 12 },
      { name: 'http://localhost:5173/assets/index.js', transferSize: 90000, encodedBodySize: 88000, duration: 40 },
    ])

    expect(downloads).toEqual([{ file: 'biology/heart.glb', sizeKb: 401.4, downloadMs: 182 }])
  })
})
