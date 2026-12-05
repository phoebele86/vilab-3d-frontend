import type { Vector3Tuple } from 'three'

import { clamp01, easeInOut, getStageIndex, getStagePhase } from '@/engines/timeline/stages'
import {
  createFlowPath,
  getDistance,
  getFlowPoint,
  getFlowSection,
  getParticleFractions,
  getSectionFraction,
  getWindow,
  lerp,
  smoothSections,
  wrap01,
  type FlowPath,
  type FlowSection,
} from '@/features/biology/processes/flowPath'
import type { SceneFrame } from '@/features/biology/processes/ProcessCanvas'

export const GAS_EXCHANGE_STAGES = [
  { key: 'inhale', end: 0.25 },
  { key: 'oxygenDiffusion', end: 0.5 },
  { key: 'carbonDioxideDiffusion', end: 0.75 },
  { key: 'exhale', end: 1 },
] as const

type StageKey = (typeof GAS_EXCHANGE_STAGES)[number]['key']

const getPhase = (key: StageKey, progress: number) => getStagePhase(GAS_EXCHANGE_STAGES, key, progress)

const getStageProgress = (key: StageKey, phase: number) => {
  const index = GAS_EXCHANGE_STAGES.findIndex((stage) => stage.key === key)
  return lerp(index > 0 ? GAS_EXCHANGE_STAGES[index - 1].end : 0, GAS_EXCHANGE_STAGES[index].end, phase)
}

export const getGasExchangeStage = (progress: number): StageKey =>
  GAS_EXCHANGE_STAGES[getStageIndex(GAS_EXCHANGE_STAGES, progress)].key

export const getAirColumn = (progress: number) => {
  const stage = getGasExchangeStage(progress)
  if (stage === 'inhale') return 'inhaled'
  return stage === 'exhale' ? 'exhaled' : null
}

export type Gas = 'oxygen' | 'carbonDioxide'

export const AIR_COMPOSITION: Record<'inhaled' | 'exhaled', Record<Gas, number>> = {
  inhaled: { oxygen: 21, carbonDioxide: 0.04 },
  exhaled: { oxygen: 16, carbonDioxide: 4 },
}

export const PERCENT_PER_MOLECULE = 1
const toMolecules = (percent: number) => Math.round(percent / PERCENT_PER_MOLECULE)

export const MOLECULE_COUNTS = {
  inhaled: toMolecules(AIR_COMPOSITION.inhaled.oxygen),
  absorbed: toMolecules(AIR_COMPOSITION.inhaled.oxygen) - toMolecules(AIR_COMPOSITION.exhaled.oxygen),
  released: toMolecules(AIR_COMPOSITION.exhaled.carbonDioxide) - toMolecules(AIR_COMPOSITION.inhaled.carbonDioxide),
}

export const GAS_COLORS: Record<Gas, string> = {
  oxygen: '#7fd3ff',
  carbonDioxide: '#f2b84b',
}

export const ALVEOLUS_RADIUS = 1.2
const CAPILLARY_RING = ALVEOLUS_RADIUS + 0.17
export const CAPILLARY_TUBE_RADIUS = 0.08
const VESSEL_X = 2.3
const VESSEL_HALF_HEIGHT = 1.1
export const VESSEL_RADIUS = 0.13
export const AIRWAY_RADIUS = 0.3
export const AIRWAY_BOTTOM_Y = ALVEOLUS_RADIUS - 0.2
export const AIRWAY_TOP_Y = ALVEOLUS_RADIUS + 1.45
const AIR_ENTRY_Y = AIRWAY_TOP_Y + 0.45
const MOUTH_Y = ALVEOLUS_RADIUS - 0.3
const AIRWAY_LANE = 0.15
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const GOLDEN_FRACTION = (Math.sqrt(5) - 1) / 2

export const BLOOD_VESSELS: Record<'inflow' | 'outflow', Vector3Tuple[]> = {
  inflow: [
    [-VESSEL_X, VESSEL_HALF_HEIGHT, 0],
    [-VESSEL_X, -VESSEL_HALF_HEIGHT, 0],
  ],
  outflow: [
    [VESSEL_X, VESSEL_HALF_HEIGHT, 0],
    [VESSEL_X, -VESSEL_HALF_HEIGHT, 0],
  ],
}

type CapillaryPart = 'inlet' | 'wrap' | 'outlet'

type CapillaryLevel = {
  y: number
  side: number
}

const CAPILLARY_LEVELS: CapillaryLevel[] = [
  { y: 0.62, side: 1 },
  { y: 0, side: 1 },
  { y: -0.62, side: 1 },
  { y: 0.32, side: -1 },
  { y: -0.32, side: -1 },
]

const WRAP_CONTROLS = 9
const WRAP_MARGIN = 0.35
const WRAP_WAVE = 0.1
const WRAP_SPEED = 0.55
const CAPILLARY_SAMPLES = 8
const INLET_X = (VESSEL_X + CAPILLARY_RING) / 2
const INLET_DEPTH = 0.2

const getRingPoint = (level: number, angle: number, side: number): Vector3Tuple => {
  const ring = Math.sqrt(CAPILLARY_RING ** 2 - level ** 2)
  return [ring * Math.cos(angle), level, side * ring * Math.sin(angle)]
}

const getCapillarySections = ({ y, side }: CapillaryLevel): FlowSection<CapillaryPart>[] => [
  {
    key: 'inlet',
    points: [
      [-VESSEL_X, y, 0],
      [-INLET_X, y, side * INLET_DEPTH],
    ],
  },
  {
    key: 'wrap',
    speed: WRAP_SPEED,
    points: Array.from({ length: WRAP_CONTROLS }, (_, index) => {
      const along = index / (WRAP_CONTROLS - 1)
      return getRingPoint(
        y + WRAP_WAVE * Math.sin(2 * Math.PI * along),
        lerp(Math.PI - WRAP_MARGIN, WRAP_MARGIN, along),
        side,
      )
    }),
  },
  {
    key: 'outlet',
    points: [
      [INLET_X, y, side * INLET_DEPTH],
      [VESSEL_X, y, 0],
    ],
  },
]

export const CAPILLARY_PATHS = CAPILLARY_LEVELS.map((level) =>
  createFlowPath(smoothSections(getCapillarySections(level), false, CAPILLARY_SAMPLES)),
)

export const getOxygenLoading = (progress: number) => easeInOut(getWindow(getPhase('oxygenDiffusion', progress), 0.1, 0.6))

const CELL_OXYGENATION: Record<CapillaryPart, (phase: number) => number> = {
  inlet: () => 0,
  wrap: (phase) => easeInOut(getWindow(phase, 0.15, 0.85)),
  outlet: () => 1,
}

export const CELLS_PER_CAPILLARY = 5
const CELL_LAPS = 9
const CELL_FADE = 0.07
const CAPILLARY_PHASE_STEP = 0.37

export const getRedCellAt = (path: FlowPath<CapillaryPart>, fraction: number, progress: number) => {
  const { key, phase } = getFlowSection(path, fraction)
  return {
    position: getFlowPoint(path, fraction),
    oxygenation: getOxygenLoading(progress) * CELL_OXYGENATION[key](phase),
    scale: clamp01(Math.min(fraction, 1 - fraction) / CELL_FADE),
  }
}

export const getRedCells = (progress: number) =>
  CAPILLARY_PATHS.flatMap((path, capillary) =>
    getParticleFractions(CELLS_PER_CAPILLARY, progress * CELL_LAPS + capillary * CAPILLARY_PHASE_STEP).map((fraction) =>
      getRedCellAt(path, fraction, progress),
    ),
  )

export const RED_CELL_TILTS = Array.from(
  { length: CAPILLARY_PATHS.length * CELLS_PER_CAPILLARY },
  (_, index): Vector3Tuple => [wrap01(index * GOLDEN_FRACTION) * Math.PI, index * GOLDEN_ANGLE, 0],
)

const BREATH_DEPTH = 0.05

export const getAlveolusScale = (progress: number) =>
  1 + BREATH_DEPTH * (easeInOut(getPhase('inhale', progress)) - easeInOut(getPhase('exhale', progress)))

const REST_REACH_MIN = 0.3
const REST_REACH_MAX = 0.72

const getRestSpots = (count: number) =>
  Array.from({ length: count }, (_, index): Vector3Tuple => {
    const height = 1 - (2 * (index + 0.5)) / count
    const ring = Math.sqrt(1 - height ** 2)
    const angle = index * GOLDEN_ANGLE
    const reach = ALVEOLUS_RADIUS * lerp(REST_REACH_MIN, REST_REACH_MAX, wrap01(index * GOLDEN_FRACTION))
    return [reach * ring * Math.cos(angle), reach * height, reach * ring * Math.sin(angle)]
  })

const getSpreadIndices = (count: number, total: number) =>
  Array.from({ length: count }, (_, index) => Math.floor(((index + 0.5) * total) / count))

const REST_SPOTS = getRestSpots(MOLECULE_COUNTS.inhaled + MOLECULE_COUNTS.released)
const CARBON_DIOXIDE_SPOTS = getSpreadIndices(MOLECULE_COUNTS.released, REST_SPOTS.length)
const CARBON_DIOXIDE_RESTS = CARBON_DIOXIDE_SPOTS.map((index) => REST_SPOTS[index])
const OXYGEN_RESTS = REST_SPOTS.filter((_, index) => !CARBON_DIOXIDE_SPOTS.includes(index))
const ABSORBED_OXYGEN = getSpreadIndices(MOLECULE_COUNTS.absorbed, OXYGEN_RESTS.length)

const EXCHANGE_PHASES = [0.2, 0.35, 0.5, 0.65, 0.8]
const EXCHANGE_SPOTS = CAPILLARY_PATHS.flatMap((path) =>
  EXCHANGE_PHASES.map((phase) => getFlowPoint(path, getSectionFraction(path, 'wrap', phase))),
)

const getNearestExchangeSpot = (point: Vector3Tuple) =>
  EXCHANGE_SPOTS.reduce((nearest, spot) => (getDistance(spot, point) < getDistance(nearest, point) ? spot : nearest))

type GasMove = {
  stage: StageKey
  path: FlowPath
  from: number
  to: number
}

export type GasMolecule = {
  gas: Gas
  atoms: Vector3Tuple[]
  moves: GasMove[]
}

const INHALE_WINDOW = [0.04, 0.92] as const
const DIFFUSION_WINDOW = [0.08, 0.9] as const
const EXHALE_WINDOW = [0.04, 0.96] as const
const STAGGER = 0.55

const getStaggerWindow = (order: number, count: number, [start, end]: readonly [number, number]) => {
  const slot = count > 1 ? (order / (count - 1)) * STAGGER : 0
  return [lerp(start, end, slot), lerp(start, end, slot + 1 - STAGGER)] as const
}

const createMove = (
  points: Vector3Tuple[],
  stage: StageKey,
  [startPhase, endPhase]: readonly [number, number],
): GasMove => ({
  stage,
  path: createFlowPath([{ key: stage, points }]),
  from: getStageProgress(stage, startPhase),
  to: getStageProgress(stage, endPhase),
})

const getLane = (order: number) => (2 * wrap01(order * GOLDEN_FRACTION) - 1) * AIRWAY_LANE

const getAirwayPoints = (lane: number): Vector3Tuple[] => [
  [lane, AIR_ENTRY_Y, 0],
  [lane, AIRWAY_TOP_Y, 0],
  [lane, MOUTH_Y, 0],
]

const EXHALE_ORDER = [
  ...OXYGEN_RESTS.filter((_, index) => !ABSORBED_OXYGEN.includes(index)),
  ...CARBON_DIOXIDE_RESTS,
].sort((a, b) => b[1] - a[1])

const getExhaleMove = (rest: Vector3Tuple) => {
  const order = EXHALE_ORDER.indexOf(rest)
  return createMove(
    [rest, ...getAirwayPoints(getLane(order)).reverse()],
    'exhale',
    getStaggerWindow(order, EXHALE_ORDER.length, EXHALE_WINDOW),
  )
}

const ATOM_SPACING = 0.1
const ATOM_OFFSETS: Record<Gas, number[]> = { oxygen: [-0.5, 0.5], carbonDioxide: [-1, 0, 1] }

const getMoleculeAtoms = (gas: Gas, index: number) => {
  const turn = index * GOLDEN_ANGLE
  const tilt = (wrap01(index * GOLDEN_FRACTION) - 0.5) * Math.PI
  const axis = [Math.cos(turn) * Math.cos(tilt), Math.sin(tilt), Math.sin(turn) * Math.cos(tilt)]
  return ATOM_OFFSETS[gas].map(
    (offset): Vector3Tuple => [axis[0] * offset * ATOM_SPACING, axis[1] * offset * ATOM_SPACING, axis[2] * offset * ATOM_SPACING],
  )
}

export const GAS_MOLECULES: GasMolecule[] = [
  ...OXYGEN_RESTS.map((rest, index): GasMolecule => {
    const absorbedOrder = ABSORBED_OXYGEN.indexOf(index)
    return {
      gas: 'oxygen',
      atoms: getMoleculeAtoms('oxygen', index),
      moves: [
        createMove(
          [...getAirwayPoints(getLane(index)), rest],
          'inhale',
          getStaggerWindow(index, OXYGEN_RESTS.length, INHALE_WINDOW),
        ),
        absorbedOrder < 0
          ? getExhaleMove(rest)
          : createMove(
              [rest, getNearestExchangeSpot(rest)],
              'oxygenDiffusion',
              getStaggerWindow(absorbedOrder, ABSORBED_OXYGEN.length, DIFFUSION_WINDOW),
            ),
      ],
    }
  }),
  ...CARBON_DIOXIDE_RESTS.map(
    (rest, index): GasMolecule => ({
      gas: 'carbonDioxide',
      atoms: getMoleculeAtoms('carbonDioxide', OXYGEN_RESTS.length + index),
      moves: [
        createMove(
          [getNearestExchangeSpot(rest), rest],
          'carbonDioxideDiffusion',
          getStaggerWindow(index, CARBON_DIOXIDE_RESTS.length, DIFFUSION_WINDOW),
        ),
        getExhaleMove(rest),
      ],
    }),
  ),
]

const MOLECULE_FADE = 0.15

export const getMoleculeState = ({ moves }: GasMolecule, progress: number) => {
  const current = moves.findLast(({ from }) => progress >= from) ?? moves[0]
  const travel = easeInOut(clamp01((progress - current.from) / (current.to - current.from)))
  const appear = current === moves[0] ? getWindow(travel, 0, MOLECULE_FADE) : 1
  const vanish = current === moves.at(-1) ? 1 - getWindow(travel, 1 - MOLECULE_FADE, 1) : 1
  return { position: getFlowPoint(current.path, travel), scale: Math.min(appear, vanish) }
}

const CENTRE: Vector3Tuple = [0, 0, 0]

export const countMoleculesInAlveolus = (progress: number) =>
  GAS_MOLECULES.reduce<Record<Gas, number>>(
    (counts, molecule) => {
      const { position, scale } = getMoleculeState(molecule, progress)
      return scale > 0 && getDistance(position, CENTRE) < ALVEOLUS_RADIUS
        ? { ...counts, [molecule.gas]: counts[molecule.gas] + 1 }
        : counts
    },
    { oxygen: 0, carbonDioxide: 0 },
  )

type LabelKey = 'airIn' | 'airOut' | 'airway' | 'alveolus' | 'capillaries' | 'oxygenPoorBlood' | 'oxygenRichBlood'

type LabelSpot = {
  key: LabelKey
  position: Vector3Tuple
}

const AIR_LABEL_POSITION: Vector3Tuple = [0, AIR_ENTRY_Y + 0.35, 0]
const AIRWAY_LABEL: LabelSpot = { key: 'airway', position: [0.95, AIRWAY_TOP_Y - 0.5, 0] }
const ALVEOLUS_LABEL: LabelSpot = { key: 'alveolus', position: [-1.4, 1.5, 0] }
const CAPILLARIES_LABEL: LabelSpot = { key: 'capillaries', position: [0, -1.75, 0] }
const BLOOD_LABEL_Y = -VESSEL_HALF_HEIGHT - 0.4
const DIFFUSION_LABELS: LabelSpot[] = [
  ALVEOLUS_LABEL,
  CAPILLARIES_LABEL,
  { key: 'oxygenPoorBlood', position: [-VESSEL_X, BLOOD_LABEL_Y, 0] },
  { key: 'oxygenRichBlood', position: [VESSEL_X, BLOOD_LABEL_Y, 0] },
]

export const GAS_EXCHANGE_LABELS: Record<StageKey, LabelSpot[]> = {
  inhale: [{ key: 'airIn', position: AIR_LABEL_POSITION }, AIRWAY_LABEL, ALVEOLUS_LABEL, CAPILLARIES_LABEL],
  oxygenDiffusion: DIFFUSION_LABELS,
  carbonDioxideDiffusion: DIFFUSION_LABELS,
  exhale: [{ key: 'airOut', position: AIR_LABEL_POSITION }, AIRWAY_LABEL, ALVEOLUS_LABEL, CAPILLARIES_LABEL],
}

export const GAS_EXCHANGE_FRAME: SceneFrame = { centre: [0, 0.8, 0], size: [6, 5.8, 1] }
