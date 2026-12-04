import { Line } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type Ref } from 'react'
import { useTranslation } from 'react-i18next'
import type { Group, Mesh } from 'three'

import { SceneLabel } from '@/components/common/SceneCanvas'
import { useSimulationClock } from '@/engines/simulation/clockStore'
import type { SimulationSceneProps } from '@/engines/simulation/types'
import {
  DURATION_SECONDS,
  getLostEnergy,
  getMechanicalEnergy,
  getPendulumState,
  toPendulumSetup,
  toRadians,
} from '@/features/physics/mechanics/pendulum-energy/pendulumModel'

const PIVOT_Y = 2.3
const BAR_HEIGHT = 1.4
const BAR_X = 1.7
const METAL = { color: '#aab3bb', metalness: 0.8, roughness: 0.3 }

type EnergyBarProps = {
  x: number
  color: string
  label: string
  barRef: Ref<Mesh>
}

const EnergyBar = ({ x, color, label, barRef }: EnergyBarProps) => (
  <group position={[x, PIVOT_Y - 2.1, 0]}>
    <mesh position={[0, BAR_HEIGHT / 2, -0.01]}>
      <boxGeometry args={[0.22, BAR_HEIGHT, 0.02]} />
      <meshStandardMaterial color="#eef1e8" transparent opacity={0.15} />
    </mesh>
    {/* Unit-height box scaled each frame; its origin sits at the bottom of the bar. */}
    <mesh ref={barRef} position={[0, 0, 0]}>
      <boxGeometry args={[0.2, 1, 0.12]} />
      <meshStandardMaterial color={color} />
    </mesh>
    <SceneLabel position={[0, -0.18, 0]} center zIndexRange={[10, 0]}>
      <span className="pointer-events-none font-chalk text-base whitespace-nowrap text-chalk">{label}</span>
    </SceneLabel>
  </group>
)

export const PendulumEnergyScene = ({ values }: SimulationSceneProps) => {
  const { t } = useTranslation()
  const setup = toPendulumSetup(values)
  const arm = useRef<Group>(null)
  const kineticBar = useRef<Mesh>(null)
  const potentialBar = useRef<Mesh>(null)
  const lostBar = useRef<Mesh>(null)
  const startAngle = toRadians(setup.startAngleDegrees)
  const bobRadius = 0.06 + 0.07 * setup.mass

  useFrame(() => {
    const { time } = useSimulationClock.getState()
    const state = getPendulumState(setup, time, DURATION_SECONDS)
    const energy = getMechanicalEnergy(setup)
    if (arm.current) arm.current.rotation.z = state.angle
    const setBar = (bar: Mesh | null, share: number) => {
      if (!bar) return
      const height = Math.max(0.001, share * BAR_HEIGHT)
      bar.scale.y = height
      bar.position.y = height / 2
    }
    setBar(kineticBar.current, state.kineticEnergy / energy)
    setBar(potentialBar.current, state.potentialEnergy / energy)
    setBar(lostBar.current, getLostEnergy(setup, state) / energy)
  })

  return (
    <group>
      <mesh position={[0, PIVOT_Y, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.8, 16]} />
        <meshStandardMaterial {...METAL} />
      </mesh>
      <Line points={[[0, PIVOT_Y, 0], [0, PIVOT_Y - setup.length - 0.2, 0]]} color="#b9c4b8" lineWidth={1} dashed dashSize={0.05} gapSize={0.04} />
      <mesh position={[0, PIVOT_Y, 0]} rotation={[0, 0, -Math.PI / 2 - startAngle]}>
        <torusGeometry args={[0.35, 0.006, 8, 48, startAngle * 2]} />
        <meshBasicMaterial color="#eef1e8" transparent opacity={0.6} />
      </mesh>
      <Line
        points={[[-1.2, PIVOT_Y - setup.length, 0], [1.2, PIVOT_Y - setup.length, 0]]}
        color="#b9c4b8"
        lineWidth={1}
      />

      <group ref={arm} position={[0, PIVOT_Y, 0]} rotation={[0, 0, startAngle]}>
        <mesh position={[0, -setup.length / 2, 0]}>
          <cylinderGeometry args={[0.006, 0.006, setup.length, 8]} />
          <meshStandardMaterial color="#eef1e8" />
        </mesh>
        <mesh position={[0, -setup.length, 0]}>
          <sphereGeometry args={[bobRadius, 32, 32]} />
          <meshStandardMaterial color="#5aa9e6" metalness={0.35} roughness={0.25} />
        </mesh>
      </group>

      <EnergyBar x={BAR_X} color="#f5c451" label={t('scenarios.pendulum-energy.labels.kinetic')} barRef={kineticBar} />
      <EnergyBar
        x={BAR_X + 0.45}
        color="#8cc7f2"
        label={t('scenarios.pendulum-energy.labels.potential')}
        barRef={potentialBar}
      />
      {setup.damping > 0 && (
        <EnergyBar x={BAR_X + 0.9} color="#e0857f" label={t('scenarios.pendulum-energy.labels.lost')} barRef={lostBar} />
      )}
    </group>
  )
}
