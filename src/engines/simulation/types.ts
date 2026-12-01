import type { ComponentType } from 'react'

export type ParameterValue = number | string | boolean
export type ParameterValues = Record<string, ParameterValue>
export type Vector3 = [number, number, number]

export type NumberParameter = {
  type: 'number'
  key: string
  min: number
  max: number
  step: number
  defaultValue: number
  unit?: string
  getMarks?: (values: ParameterValues) => Record<number, string>
}

export type ChoiceParameter = {
  type: 'choice'
  key: string
  options: readonly string[]
  defaultValue: string
}

export type ToggleParameter = {
  type: 'toggle'
  key: string
  defaultValue: boolean
}

export type Parameter = NumberParameter | ChoiceParameter | ToggleParameter

export type Readout = {
  key: string
  value: number | null
  unit?: string
  digits?: number
}

export type Preset = {
  key: string
  apply: (values: ParameterValues) => ParameterValues
  isActive: (values: ParameterValues) => boolean
}

export type ChartSeries = {
  key: string
  unit: string
}

// A time-based scenario describes its state as a pure function of time, so the scene and the chart agree.
export type TimeModel = {
  durationSeconds: number
  series: ChartSeries[]
  sample: (values: ParameterValues, time: number) => Record<string, number>
}

export type SimulationSceneProps = {
  values: ParameterValues
  reducedMotion: boolean
}

export type SimulationScenario = {
  id: string
  parameters: Parameter[]
  camera: { position: Vector3; target?: Vector3; fov?: number }
  Scene: ComponentType<SimulationSceneProps>
  presets?: Preset[]
  getReadouts?: (values: ParameterValues) => Readout[]
  timeModel?: TimeModel
  Insight?: ComponentType<{ values: ParameterValues }>
}
