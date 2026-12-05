import type { Vector3Tuple } from 'three'

import { easeInOut, getStageIndex, getStagePhase } from '@/engines/timeline/stages'
import { getBloodColor } from '@/features/biology/processes/bloodColors'
import {
  createFlowPath,
  getFlowPoint,
  getFlowSection,
  getParticleFractions,
  getSectionLines,
  getWindow,
  lerp,
  smoothSections,
  wrap01,
  type FlowSection,
} from '@/features/biology/processes/flowPath'
import type { SceneFrame } from '@/features/biology/processes/ProcessCanvas'

export const BLOOD_CIRCULATION_STAGES = [
  { key: 'overview', end: 0.2 },
  { key: 'pulmonary', end: 0.5 },
  { key: 'systemic', end: 0.8 },
  { key: 'together', end: 1 },
] as const

type StageKey = (typeof BLOOD_CIRCULATION_STAGES)[number]['key']

export const CIRCULATION_LOOPS = ['pulmonary', 'systemic'] as const
export type CirculationLoop = (typeof CIRCULATION_LOOPS)[number]

export type CirculationPart =
  | 'rightVentricle'
  | 'pulmonaryArtery'
  | 'lungCapillaries'
  | 'pulmonaryVeins'
  | 'leftAtrium'
  | 'leftVentricle'
  | 'aorta'
  | 'bodyCapillaries'
  | 'venaCava'
  | 'rightAtrium'

type OxygenState = 'poor' | 'rich' | 'loading' | 'unloading'

type CirculationSection = FlowSection<CirculationPart> & {
  loop: CirculationLoop
  oxygen: OxygenState
  vesselRadius?: number
}

const LUNG_Y = 2.3
const BODY_Y = -2.25
const BED_HALF_WIDTH = 2
const BED_WAVE = 0.2
const BED_HALF_WAVES = 5
const BED_CONTROLS = 21
const CHAMBER_SPEED = 0.7
const CAPILLARY_SPEED = 0.6
const SAMPLES_PER_SPAN = 8

const getCapillaryBed = (y: number, fromX: number, toX: number, sign: number) =>
  Array.from({ length: BED_CONTROLS }, (_, index): Vector3Tuple => {
    const along = index / (BED_CONTROLS - 1)
    return [lerp(fromX, toX, along), y + sign * BED_WAVE * Math.sin(Math.PI * BED_HALF_WAVES * along), 0]
  })

const SECTIONS: CirculationSection[] = [
  {
    key: 'rightVentricle',
    loop: 'pulmonary',
    oxygen: 'poor',
    speed: CHAMBER_SPEED,
    points: [
      [-0.6, -0.12, 0.02],
      [-0.66, -0.6, 0.05],
      [-0.44, -0.8, 0.12],
      [-0.27, -0.45, 0.2],
    ],
  },
  {
    key: 'pulmonaryArtery',
    loop: 'pulmonary',
    oxygen: 'poor',
    vesselRadius: 0.1,
    points: [
      [-0.2, -0.25, 0.3],
      [-0.03, 0.35, 0.45],
      [0, 0.9, 0.4],
      [-0.25, 1.3, 0.3],
      [-0.8, 1.55, 0.15],
      [-1.5, 1.7, 0.05],
      [-2.05, 1.95, 0],
    ],
  },
  {
    key: 'lungCapillaries',
    loop: 'pulmonary',
    oxygen: 'loading',
    vesselRadius: 0.045,
    speed: CAPILLARY_SPEED,
    points: getCapillaryBed(LUNG_Y, -BED_HALF_WIDTH, BED_HALF_WIDTH, 1),
  },
  {
    key: 'pulmonaryVeins',
    loop: 'pulmonary',
    oxygen: 'rich',
    vesselRadius: 0.09,
    points: [
      [2.12, 2.02, 0],
      [1.75, 1.7, 0.05],
      [1.15, 1.42, 0.1],
      [0.68, 1.02, 0.08],
    ],
  },
  {
    key: 'leftAtrium',
    loop: 'pulmonary',
    oxygen: 'rich',
    speed: CHAMBER_SPEED,
    points: [
      [0.56, 0.72, 0.05],
      [0.68, 0.42, 0],
      [0.62, 0.12, 0],
    ],
  },
  {
    key: 'leftVentricle',
    loop: 'systemic',
    oxygen: 'rich',
    speed: CHAMBER_SPEED,
    points: [
      [0.6, -0.12, 0.02],
      [0.55, -0.7, 0.05],
      [0.8, -0.88, 0.1],
      [0.98, -0.45, 0.1],
    ],
  },
  {
    key: 'aorta',
    loop: 'systemic',
    oxygen: 'rich',
    vesselRadius: 0.12,
    points: [
      [1.06, -0.22, 0.05],
      [1.22, 0.5, -0.1],
      [1.42, 1, -0.15],
      [1.85, 1.22, -0.15],
      [2.3, 1, -0.1],
      [2.5, 0.4, 0],
      [2.5, -0.6, 0],
      [2.45, -1.5, 0],
      [2.22, -1.98, 0],
    ],
  },
  {
    key: 'bodyCapillaries',
    loop: 'systemic',
    oxygen: 'unloading',
    vesselRadius: 0.045,
    speed: CAPILLARY_SPEED,
    points: getCapillaryBed(BODY_Y, BED_HALF_WIDTH, -BED_HALF_WIDTH, -1),
  },
  {
    key: 'venaCava',
    loop: 'systemic',
    oxygen: 'poor',
    vesselRadius: 0.12,
    points: [
      [-2.22, -1.98, 0],
      [-2.5, -1.3, 0],
      [-2.5, -0.2, 0],
      [-2.3, 0.35, 0],
      [-1.75, 0.5, 0],
      [-1.2, 0.45, 0],
    ],
  },
  {
    key: 'rightAtrium',
    loop: 'systemic',
    oxygen: 'poor',
    speed: CHAMBER_SPEED,
    points: [
      [-1, 0.45, 0],
      [-0.68, 0.42, 0],
      [-0.62, 0.12, 0],
    ],
  },
]

const SECTION_BY_KEY = Object.fromEntries(SECTIONS.map((section) => [section.key, section])) as Record<
  CirculationPart,
  CirculationSection
>

const SMOOTH_SECTIONS = smoothSections(SECTIONS, true, SAMPLES_PER_SPAN)

export const CIRCULATION_PATH = createFlowPath(SMOOTH_SECTIONS, true)

export const LOOP_PARTS: Record<CirculationLoop, CirculationPart[]> = {
  pulmonary: SECTIONS.filter(({ loop }) => loop === 'pulmonary').map(({ key }) => key),
  systemic: SECTIONS.filter(({ loop }) => loop === 'systemic').map(({ key }) => key),
}

const EXCHANGE_START = 0.15
const EXCHANGE_END = 0.85
const getExchange = (phase: number) => easeInOut(getWindow(phase, EXCHANGE_START, EXCHANGE_END))

const OXYGENATION: Record<OxygenState, (phase: number) => number> = {
  poor: () => 0,
  rich: () => 1,
  loading: getExchange,
  unloading: (phase) => 1 - getExchange(phase),
}

const getPartColor = (key: CirculationPart, phase: number) => getBloodColor(OXYGENATION[SECTION_BY_KEY[key].oxygen](phase))

export const getBloodAt = (fraction: number) => {
  const { key, phase } = getFlowSection(CIRCULATION_PATH, fraction)
  const { loop, oxygen } = SECTION_BY_KEY[key]
  return { part: key, loop, position: getFlowPoint(CIRCULATION_PATH, fraction), oxygenation: OXYGENATION[oxygen](phase) }
}

export const BLOOD_CELL_COUNT = 96
const FLOW_LAPS = 2.5

export const getBloodCells = (progress: number) =>
  getParticleFractions(BLOOD_CELL_COUNT, progress * FLOW_LAPS).map(getBloodAt)

const SECTION_LINES = getSectionLines(SMOOTH_SECTIONS, true)

export const CIRCULATION_VESSELS = SECTIONS.flatMap(({ key, loop, vesselRadius }, index) =>
  vesselRadius
    ? [
        {
          key,
          loop,
          radius: vesselRadius,
          points: SECTION_LINES[index].points,
          color: getPartColor(key, 0),
          endColor: getPartColor(key, 1),
        },
      ]
    : [],
)

type HeartPart = 'atria' | 'ventricles'

type ChamberShape = {
  key: CirculationPart
  part: HeartPart
  centre: Vector3Tuple
  radii: Vector3Tuple
}

const CHAMBER_SHAPES: ChamberShape[] = [
  { key: 'rightAtrium', part: 'atria', centre: [-0.62, 0.42, 0], radii: [0.44, 0.38, 0.34] },
  { key: 'leftAtrium', part: 'atria', centre: [0.62, 0.42, 0], radii: [0.44, 0.38, 0.34] },
  { key: 'rightVentricle', part: 'ventricles', centre: [-0.55, -0.58, 0], radii: [0.5, 0.56, 0.42] },
  { key: 'leftVentricle', part: 'ventricles', centre: [0.6, -0.62, 0], radii: [0.56, 0.62, 0.46] },
]

export const HEART_CHAMBERS = CHAMBER_SHAPES.map((shape) => ({
  ...shape,
  loop: SECTION_BY_KEY[shape.key].loop,
  color: getPartColor(shape.key, 0),
}))

type Backdrop = {
  key: string
  loop: CirculationLoop
  centre: Vector3Tuple
  radii: Vector3Tuple
  color: string
}

export const CIRCULATION_BACKDROPS: Backdrop[] = [
  { key: 'lungs', loop: 'pulmonary', centre: [0, LUNG_Y, -0.3], radii: [2.4, 0.55, 0.12], color: '#f29bb8' },
  { key: 'organs', loop: 'systemic', centre: [0, BODY_Y, -0.3], radii: [2.4, 0.55, 0.12], color: '#e8c39e' },
]

const CARDIAC_CYCLE_SECONDS = { atrialContraction: 0.1, ventricularContraction: 0.3, relaxation: 0.4 }
const CYCLE_SECONDS =
  CARDIAC_CYCLE_SECONDS.atrialContraction + CARDIAC_CYCLE_SECONDS.ventricularContraction + CARDIAC_CYCLE_SECONDS.relaxation
const ATRIA_END = CARDIAC_CYCLE_SECONDS.atrialContraction / CYCLE_SECONDS
const VENTRICLES_END = ATRIA_END + CARDIAC_CYCLE_SECONDS.ventricularContraction / CYCLE_SECONDS
const HEARTBEATS = 30
const CONTRACTION_DEPTH = 0.08

export const getHeartbeat = (progress: number): Record<HeartPart, number> => {
  const cycle = wrap01(progress * HEARTBEATS)
  const squeeze = (start: number, end: number) =>
    cycle >= start && cycle < end ? CONTRACTION_DEPTH * Math.sin((Math.PI * (cycle - start)) / (end - start)) : 0
  return { atria: 1 - squeeze(0, ATRIA_END), ventricles: 1 - squeeze(ATRIA_END, VENTRICLES_END) }
}

export const DIMMED_FOCUS = 0.18
const FOCUS_FADE = 0.12

const LOOP_FOCUS: Record<StageKey, Record<CirculationLoop, number>> = {
  overview: { pulmonary: 1, systemic: 1 },
  pulmonary: { pulmonary: 1, systemic: DIMMED_FOCUS },
  systemic: { pulmonary: DIMMED_FOCUS, systemic: 1 },
  together: { pulmonary: 1, systemic: 1 },
}

export const getCirculationStage = (progress: number): StageKey =>
  BLOOD_CIRCULATION_STAGES[getStageIndex(BLOOD_CIRCULATION_STAGES, progress)].key

export const getLoopFocus = (progress: number): Record<CirculationLoop, number> => {
  const index = getStageIndex(BLOOD_CIRCULATION_STAGES, progress)
  const { key } = BLOOD_CIRCULATION_STAGES[index]
  const previous = LOOP_FOCUS[BLOOD_CIRCULATION_STAGES[Math.max(0, index - 1)].key]
  const blend = easeInOut(getWindow(getStagePhase(BLOOD_CIRCULATION_STAGES, key, progress), 0, FOCUS_FADE))
  return {
    pulmonary: lerp(previous.pulmonary, LOOP_FOCUS[key].pulmonary, blend),
    systemic: lerp(previous.systemic, LOOP_FOCUS[key].systemic, blend),
  }
}

export const getFocusedLoop = (progress: number): CirculationLoop | null => {
  const stage = getCirculationStage(progress)
  return stage === 'pulmonary' || stage === 'systemic' ? stage : null
}

type LabelKey = CirculationPart | 'lungs' | 'organs' | 'pulmonaryLoop' | 'systemicLoop'

type LabelSpot = {
  key: LabelKey
  position: Vector3Tuple
}

const LABEL_DEPTH = 0.5
const LUNG_LABEL: LabelSpot = { key: 'lungs', position: [0, LUNG_Y + 0.55, 0] }
const ORGANS_LABEL: LabelSpot = { key: 'organs', position: [0, BODY_Y - 0.6, 0] }

const getChamberLabel = (key: CirculationPart): LabelSpot => {
  const [x, y] = CHAMBER_SHAPES.find((shape) => shape.key === key)?.centre ?? [0, 0, 0]
  return { key, position: [x, y, LABEL_DEPTH] }
}

export const CIRCULATION_LABELS: Record<StageKey, LabelSpot[]> = {
  overview: [
    ...CHAMBER_SHAPES.map(({ key }) => getChamberLabel(key)),
    LUNG_LABEL,
    ORGANS_LABEL,
  ],
  pulmonary: [
    getChamberLabel('rightVentricle'),
    getChamberLabel('leftAtrium'),
    { key: 'pulmonaryArtery', position: [-1, 1.88, 0] },
    { key: 'lungCapillaries', position: LUNG_LABEL.position },
    { key: 'pulmonaryVeins', position: [1.05, 1.88, 0] },
  ],
  systemic: [
    getChamberLabel('leftVentricle'),
    getChamberLabel('rightAtrium'),
    { key: 'aorta', position: [1.85, -0.9, 0] },
    { key: 'bodyCapillaries', position: ORGANS_LABEL.position },
    { key: 'venaCava', position: [-1.85, -0.9, 0] },
  ],
  together: [
    { key: 'pulmonaryLoop', position: [0.3, 1.85, 0] },
    { key: 'systemicLoop', position: [0, -1.62, 0] },
    LUNG_LABEL,
    ORGANS_LABEL,
  ],
}

export const CIRCULATION_FRAME: SceneFrame = { centre: [0, 0, 0], size: [5.8, 6.4, 1] }
