import type { ComponentType } from 'react'

export type TimelineStage = {
  key: string
  // Progress (0–1) at which this stage ends
  end: number
}

export type TimelineViewProps = {
  config: Record<string, unknown>
}

// Scene renders the whole scene area and reads progress from useTimelinePlayback inside useFrame.
export type TimelineScenario = {
  id: string
  stages: readonly TimelineStage[]
  durationSeconds: number
  Scene: ComponentType<TimelineViewProps>
  Panel?: ComponentType<TimelineViewProps>
  Details?: ComponentType<TimelineViewProps>
}
