import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import type { Mesh, MeshStandardMaterial } from 'three'

import { useTimelinePlayback } from '@/engines/timeline/playbackStore'
import {
  BLOOD_CELL_COUNT,
  CIRCULATION_BACKDROPS,
  CIRCULATION_FRAME,
  CIRCULATION_LABELS,
  CIRCULATION_VESSELS,
  getBloodCells,
  getCirculationStage,
  getHeartbeat,
  getLoopFocus,
  HEART_CHAMBERS,
} from '@/features/biology/processes/blood-circulation/bloodCirculationTimeline'
import { getBloodColor } from '@/features/biology/processes/bloodColors'
import { FlowTube } from '@/features/biology/processes/FlowTube'
import { ProcessCanvas, ProcessLabel } from '@/features/biology/processes/ProcessCanvas'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const CELL_RADIUS = 0.06
const CELL_INDICES = Array.from({ length: BLOOD_CELL_COUNT }, (_, index) => index)
const VESSEL_OPACITY = 0.38
const CHAMBER_OPACITY = 0.32
const BACKDROP_OPACITY = 0.14

const Backdrops = () => {
  const materials = useRef<(MeshStandardMaterial | null)[]>([])

  useFrame(() => {
    const focus = getLoopFocus(useTimelinePlayback.getState().progress)
    CIRCULATION_BACKDROPS.forEach(({ loop }, index) => {
      const material = materials.current[index]
      if (material) material.opacity = BACKDROP_OPACITY * focus[loop]
    })
  })

  return (
    <group>
      {CIRCULATION_BACKDROPS.map(({ key, centre, radii, color }, index) => (
        <mesh key={key} position={centre} scale={radii}>
          <sphereGeometry args={[1, 32, 16]} />
          <meshStandardMaterial
            ref={(material) => {
              materials.current[index] = material
            }}
            color={color}
            transparent
            opacity={BACKDROP_OPACITY}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

const HeartChambers = ({ isBeating }: { isBeating: boolean }) => {
  const chambers = useRef<(Mesh | null)[]>([])
  const materials = useRef<(MeshStandardMaterial | null)[]>([])

  useFrame(() => {
    const { progress } = useTimelinePlayback.getState()
    const beat = getHeartbeat(progress)
    const focus = getLoopFocus(progress)
    HEART_CHAMBERS.forEach(({ part, radii, loop }, index) => {
      const squeeze = isBeating ? beat[part] : 1
      chambers.current[index]?.scale.set(radii[0] * squeeze, radii[1] * squeeze, radii[2] * squeeze)
      const material = materials.current[index]
      if (material) material.opacity = CHAMBER_OPACITY * focus[loop]
    })
  })

  return (
    <group>
      {HEART_CHAMBERS.map(({ key, centre, radii, color }, index) => (
        <mesh
          key={key}
          position={centre}
          scale={radii}
          ref={(mesh) => {
            chambers.current[index] = mesh
          }}
        >
          <sphereGeometry args={[1, 32, 24]} />
          <meshStandardMaterial
            ref={(material) => {
              materials.current[index] = material
            }}
            color={color}
            transparent
            opacity={CHAMBER_OPACITY}
            depthWrite={false}
            roughness={0.6}
          />
        </mesh>
      ))}
    </group>
  )
}

const Vessels = () => {
  const materials = useRef<(MeshStandardMaterial | null)[]>([])

  useFrame(() => {
    const focus = getLoopFocus(useTimelinePlayback.getState().progress)
    CIRCULATION_VESSELS.forEach(({ loop }, index) => {
      const material = materials.current[index]
      if (material) material.opacity = VESSEL_OPACITY * focus[loop]
    })
  })

  return (
    <group>
      {CIRCULATION_VESSELS.map(({ key, points, radius, color, endColor }, index) => (
        <FlowTube
          key={key}
          points={points}
          radius={radius}
          color={color}
          endColor={endColor}
          opacity={VESSEL_OPACITY}
          materialRef={(material) => {
            materials.current[index] = material
          }}
        />
      ))}
    </group>
  )
}

const BloodCells = () => {
  const cells = useRef<(Mesh | null)[]>([])
  const materials = useRef<(MeshStandardMaterial | null)[]>([])

  useFrame(() => {
    const { progress } = useTimelinePlayback.getState()
    const focus = getLoopFocus(progress)
    getBloodCells(progress).forEach(({ position, loop, oxygenation }, index) => {
      cells.current[index]?.position.set(...position)
      const material = materials.current[index]
      if (!material) return
      const color = getBloodColor(oxygenation)
      material.color.set(color)
      material.emissive.set(color)
      material.opacity = focus[loop]
    })
  })

  return (
    <group>
      {CELL_INDICES.map((index) => (
        <mesh
          key={index}
          ref={(mesh) => {
            cells.current[index] = mesh
          }}
        >
          <sphereGeometry args={[CELL_RADIUS, 12, 12]} />
          <meshStandardMaterial
            ref={(material) => {
              materials.current[index] = material
            }}
            transparent
            emissiveIntensity={0.35}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  )
}

export const BloodCirculationScene = () => {
  const { t } = useTranslation()
  const stage = useTimelinePlayback((state) => getCirculationStage(state.progress))
  const isReducedMotion = usePrefersReducedMotion()

  return (
    <ProcessCanvas frame={CIRCULATION_FRAME}>
      <Backdrops />
      <HeartChambers isBeating={!isReducedMotion} />
      <Vessels />
      <BloodCells />
      {CIRCULATION_LABELS[stage].map(({ key, position }) => (
        <ProcessLabel key={key} text={t(`scenarios.blood-circulation.labels.${key}`)} position={position} />
      ))}
    </ProcessCanvas>
  )
}
