import type { ComponentType } from 'react'

export type TimelineStage = {
  key: string
  end: number
}

export type TimelineViewProps = {
  config: Record<string, unknown>
}

export type TimelineScenario = {
  id: string
  stages: readonly TimelineStage[]
  durationSeconds: number
  Scene: ComponentType<TimelineViewProps>
  Panel?: ComponentType<TimelineViewProps>
  Details?: ComponentType<TimelineViewProps>
}
