import type { TimelineStage } from '@/engines/timeline/types'

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

export const getStageIndex = (stages: readonly TimelineStage[], progress: number) =>
  Math.max(0, stages.findIndex(({ end }) => progress <= end))

// Local progress (0–1) inside one stage, 0 before it starts and 1 after it ends.
export const getStagePhase = (stages: readonly TimelineStage[], key: string, progress: number) => {
  const index = stages.findIndex((stage) => stage.key === key)
  if (index < 0) return 0
  const start = index === 0 ? 0 : (stages.at(index - 1)?.end ?? 0)
  const end = stages.at(index)?.end ?? 1
  return clamp01((progress - start) / (end - start))
}
