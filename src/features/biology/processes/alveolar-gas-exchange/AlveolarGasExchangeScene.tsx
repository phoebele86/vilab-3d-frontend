import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { DoubleSide, type Group, type Mesh, type MeshStandardMaterial } from 'three'

import { useTimelinePlayback } from '@/engines/timeline/playbackStore'
import {
  AIRWAY_BOTTOM_Y,
  AIRWAY_RADIUS,
  AIRWAY_TOP_Y,
  ALVEOLUS_RADIUS,
  BLOOD_VESSELS,
  CAPILLARY_PATHS,
  CAPILLARY_TUBE_RADIUS,
  GAS_COLORS,
  GAS_EXCHANGE_FRAME,
  GAS_EXCHANGE_LABELS,
  GAS_MOLECULES,
  getAlveolusScale,
  getGasExchangeStage,
  getMoleculeState,
  getOxygenLoading,
  getRedCells,
  RED_CELL_TILTS,
  VESSEL_RADIUS,
} from '@/features/biology/processes/alveolar-gas-exchange/gasExchangeTimeline'
import { BLOOD_COLORS, getBloodColor } from '@/features/biology/processes/bloodColors'
import { FlowTube } from '@/features/biology/processes/FlowTube'
import { ProcessCanvas, ProcessLabel } from '@/features/biology/processes/ProcessCanvas'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const TISSUE_COLOR = '#f29bb8'
const TISSUE_OPACITY = 0.18
const CAPILLARY_WALL_COLOR = '#f6c1cc'
const CAPILLARY_OPACITY = 0.3
const VESSEL_OPACITY = 0.55
const ATOM_RADIUS = 0.055
const RED_CELL_RADIUS = 0.085
const RED_CELL_FLATTEN = 0.45
const AIRWAY_HEIGHT = AIRWAY_TOP_Y - AIRWAY_BOTTOM_Y
const HIDDEN_SCALE = 1e-3

const TissueMaterial = () => (
  <meshStandardMaterial
    color={TISSUE_COLOR}
    transparent
    opacity={TISSUE_OPACITY}
    depthWrite={false}
    side={DoubleSide}
    roughness={0.7}
  />
)

const Alveolus = ({ isBreathing }: { isBreathing: boolean }) => {
  const alveolus = useRef<Mesh>(null)

  useFrame(() => {
    alveolus.current?.scale.setScalar(isBreathing ? getAlveolusScale(useTimelinePlayback.getState().progress) : 1)
  })

  return (
    <group>
      <mesh ref={alveolus}>
        <sphereGeometry args={[ALVEOLUS_RADIUS, 48, 32]} />
        <TissueMaterial />
      </mesh>
      <mesh position={[0, (AIRWAY_TOP_Y + AIRWAY_BOTTOM_Y) / 2, 0]}>
        <cylinderGeometry args={[AIRWAY_RADIUS, AIRWAY_RADIUS, AIRWAY_HEIGHT, 32, 1, true]} />
        <TissueMaterial />
      </mesh>
    </group>
  )
}

const BloodSupply = () => {
  const outflow = useRef<MeshStandardMaterial>(null)

  useFrame(() => {
    outflow.current?.color.set(getBloodColor(getOxygenLoading(useTimelinePlayback.getState().progress)))
  })

  return (
    <group>
      {CAPILLARY_PATHS.map(({ points }, index) => (
        <FlowTube
          key={index}
          points={points}
          radius={CAPILLARY_TUBE_RADIUS}
          color={CAPILLARY_WALL_COLOR}
          opacity={CAPILLARY_OPACITY}
        />
      ))}
      <FlowTube
        points={BLOOD_VESSELS.inflow}
        radius={VESSEL_RADIUS}
        color={BLOOD_COLORS.oxygenPoor}
        opacity={VESSEL_OPACITY}
      />
      <FlowTube
        points={BLOOD_VESSELS.outflow}
        radius={VESSEL_RADIUS}
        color={BLOOD_COLORS.oxygenPoor}
        opacity={VESSEL_OPACITY}
        materialRef={outflow}
      />
    </group>
  )
}

const RedCells = () => {
  const cells = useRef<(Mesh | null)[]>([])
  const materials = useRef<(MeshStandardMaterial | null)[]>([])

  useFrame(() => {
    getRedCells(useTimelinePlayback.getState().progress).forEach(({ position, oxygenation, scale }, index) => {
      const cell = cells.current[index]
      if (cell) {
        cell.position.set(...position)
        cell.scale.set(scale, scale * RED_CELL_FLATTEN, scale)
        cell.visible = scale > 0
      }
      const material = materials.current[index]
      if (!material) return
      const color = getBloodColor(oxygenation)
      material.color.set(color)
      material.emissive.set(color)
    })
  })

  return (
    <group>
      {RED_CELL_TILTS.map((tilt, index) => (
        <mesh
          key={index}
          rotation={tilt}
          ref={(mesh) => {
            cells.current[index] = mesh
          }}
        >
          <sphereGeometry args={[RED_CELL_RADIUS, 16, 12]} />
          <meshStandardMaterial
            ref={(material) => {
              materials.current[index] = material
            }}
            emissiveIntensity={0.3}
            roughness={0.45}
          />
        </mesh>
      ))}
    </group>
  )
}

const Molecules = () => {
  const molecules = useRef<(Group | null)[]>([])

  useFrame(() => {
    const { progress } = useTimelinePlayback.getState()
    GAS_MOLECULES.forEach((molecule, index) => {
      const group = molecules.current[index]
      if (!group) return
      const { position, scale } = getMoleculeState(molecule, progress)
      group.position.set(...position)
      group.scale.setScalar(Math.max(scale, HIDDEN_SCALE))
      group.visible = scale > 0
    })
  })

  return (
    <group>
      {GAS_MOLECULES.map(({ gas, atoms }, index) => (
        <group
          key={index}
          ref={(group) => {
            molecules.current[index] = group
          }}
        >
          {atoms.map((atom, slot) => (
            <mesh key={slot} position={atom}>
              <sphereGeometry args={[ATOM_RADIUS, 12, 12]} />
              <meshStandardMaterial
                color={GAS_COLORS[gas]}
                emissive={GAS_COLORS[gas]}
                emissiveIntensity={0.35}
                roughness={0.35}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

export const AlveolarGasExchangeScene = () => {
  const { t } = useTranslation()
  const stage = useTimelinePlayback((state) => getGasExchangeStage(state.progress))
  const isReducedMotion = usePrefersReducedMotion()

  return (
    <ProcessCanvas frame={GAS_EXCHANGE_FRAME}>
      <Alveolus isBreathing={!isReducedMotion} />
      <BloodSupply />
      <RedCells />
      <Molecules />
      {GAS_EXCHANGE_LABELS[stage].map(({ key, position }) => (
        <ProcessLabel key={key} text={t(`scenarios.alveolar-gas-exchange.labels.${key}`)} position={position} />
      ))}
    </ProcessCanvas>
  )
}
