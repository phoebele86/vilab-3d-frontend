import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type Ref } from 'react'
import type { Group, Mesh, MeshBasicMaterial, Vector3Tuple } from 'three'

import {
  ELECTRON_RADIUS,
  getNucleonPositions,
  getShellElectronPositions,
  getShellRadius,
  NUCLEON_RADIUS,
  PARTICLE_COLORS,
  RING_OPACITY,
} from '@/engines/structure/bohrLayout'

const RING_COLOR = '#eef1e8'
const ELECTRON_ANGULAR_SPEED = 0.6
const SHELL_STAGGER = 0.35

type NucleusProps = {
  protons: number
  neutrons: number
}

export const Nucleus = ({ protons, neutrons }: NucleusProps) => {
  const nucleons = useMemo(() => getNucleonPositions(protons, neutrons), [protons, neutrons])

  return (
    <group>
      {nucleons.map(({ position, isProton }, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[NUCLEON_RADIUS, 16, 16]} />
          <meshStandardMaterial color={isProton ? PARTICLE_COLORS.proton : PARTICLE_COLORS.neutron} roughness={0.45} />
        </mesh>
      ))}
    </group>
  )
}

type ShellRingProps = {
  radius: number
  materialRef?: Ref<MeshBasicMaterial>
}

export const ShellRing = ({ radius, materialRef }: ShellRingProps) => (
  <mesh>
    <torusGeometry args={[radius, 0.012, 8, 128]} />
    <meshBasicMaterial ref={materialRef} color={RING_COLOR} transparent opacity={RING_OPACITY} />
  </mesh>
)

type ElectronProps = {
  position?: Vector3Tuple
  color?: string
  ref?: Ref<Mesh>
}

export const Electron = ({ position, color = PARTICLE_COLORS.electron, ref }: ElectronProps) => (
  <mesh ref={ref} position={position}>
    <sphereGeometry args={[ELECTRON_RADIUS, 16, 16]} />
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} roughness={0.3} />
  </mesh>
)

type BohrAtomProps = {
  protons: number
  neutrons: number
  shells: readonly number[]
  isSpinning: boolean
}

export const BohrAtom = ({ protons, neutrons, shells, isSpinning }: BohrAtomProps) => {
  const shellGroups = useRef<(Group | null)[]>([])

  useFrame((_, delta) => {
    if (!isSpinning) return
    shellGroups.current.forEach((group, index) => {
      if (group) group.rotation.z += (delta * ELECTRON_ANGULAR_SPEED) / (index + 1)
    })
  })

  return (
    <group>
      <Nucleus protons={protons} neutrons={neutrons} />
      {shells.map((count, index) => {
        const radius = getShellRadius(index)
        return (
          <group key={index}>
            <ShellRing radius={radius} />
            <group
              ref={(group) => {
                shellGroups.current[index] = group
              }}
            >
              {getShellElectronPositions(count, radius, Math.PI / 2 + index * SHELL_STAGGER).map((position, slot) => (
                <Electron key={slot} position={position} />
              ))}
            </group>
          </group>
        )
      })}
    </group>
  )
}
