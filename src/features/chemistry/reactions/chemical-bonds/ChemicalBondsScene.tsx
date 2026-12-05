import { Bounds, OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Fragment, useRef } from 'react'
import type { Group, Mesh, MeshBasicMaterial, Vector3Tuple } from 'three'

import { SceneCanvas, SceneLabel } from '@/components/common/SceneCanvas'
import { getAtom, getElectronShells } from '@/engines/structure/atomicStructure'
import { Electron, Nucleus, ShellRing } from '@/engines/structure/BohrAtom'
import { getShellElectronPositions, getShellRadius, RING_OPACITY } from '@/engines/structure/bohrLayout'
import { CrystalLattice } from '@/engines/structure/CrystalLattice'
import { buildLattice, createRockSaltLattice } from '@/engines/structure/latticeGeometry'
import { useTimelinePlayback } from '@/engines/timeline/playbackStore'
import { BOND_COLORS, LATTICE_ION_STYLES } from '@/features/chemistry/reactions/chemical-bonds/bondColors'
import {
  ATOM_OUTER_RADIUS,
  getActScales,
  getIonicBondState,
  getLabelMode,
  getLatticeTurn,
  getWaterState,
  HYDROGEN_SHELL_RADIUS,
  OXYGEN_LONE_PAIR_ELECTRONS,
  OXYGEN_OUTER_RADIUS,
  WATER_BOND_DIRECTIONS,
  WATER_OFFSET_Y,
  type LabelMode,
} from '@/features/chemistry/reactions/chemical-bonds/chemicalBondsTimeline'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const SODIUM = getAtom('Na')
const CHLORINE = getAtom('Cl')
const OXYGEN = getAtom('O')
const HYDROGEN = getAtom('H')
const SODIUM_SHELLS = getElectronShells(SODIUM.protons)
const CHLORINE_SHELLS = getElectronShells(CHLORINE.protons)
const CHLORINE_OUTER_ELECTRONS = CHLORINE_SHELLS.at(-1) ?? 0
const OXYGEN_SHELLS = getElectronShells(OXYGEN.protons)

const FRAME_WIDTH = 12
const FRAME_HEIGHT = 7.2
const ATOM_LABEL_Y = -(ATOM_OUTER_RADIUS + 0.5)
const INNER_SHELL_START_ANGLE = Math.PI / 4
const SHARED_PAIR_GLOW_OPACITY = 0.22

const LATTICE_SPACING = 0.9
const LATTICE_CELLS = 2
const LATTICE_ATOMS = buildLattice(createRockSaltLattice('Na', 'Cl', LATTICE_SPACING), LATTICE_CELLS)
const LATTICE_TILT = 0.5
const LATTICE_BASE_TURN = -Math.PI / 4
const LATTICE_HALF = LATTICE_CELLS * LATTICE_SPACING
const LATTICE_LABEL_Y = LATTICE_HALF + 0.5
const LATTICE_LABELS: { text: string; position: Vector3Tuple }[] = [
  { text: 'Cl⁻', position: [LATTICE_HALF, LATTICE_LABEL_Y, LATTICE_HALF] },
  { text: 'Na⁺', position: [LATTICE_HALF - LATTICE_SPACING, LATTICE_LABEL_Y, LATTICE_HALF] },
]

const applyActScale = (group: Group | null, scale: number) => {
  if (!group) return
  group.visible = scale > 0
  group.scale.setScalar(Math.max(scale, 1e-3))
}

type ChalkLabelProps = {
  text: string
  position: Vector3Tuple
}

const ChalkLabel = ({ text, position }: ChalkLabelProps) => (
  <SceneLabel position={position} center zIndexRange={[10, 0]}>
    <span className="pointer-events-none font-chalk text-xl whitespace-nowrap text-chalk chalk-glow">{text}</span>
  </SceneLabel>
)

type InnerShellsProps = {
  shells: readonly number[]
  color: string
}

const InnerShells = ({ shells, color }: InnerShellsProps) => (
  <group>
    {shells.map((count, index) => (
      <Fragment key={index}>
        <ShellRing radius={getShellRadius(index)} />
        {getShellElectronPositions(count, getShellRadius(index), INNER_SHELL_START_ANGLE).map((position, slot) => (
          <Electron key={slot} position={position} color={color} />
        ))}
      </Fragment>
    ))}
  </group>
)

const IonicBondAct = ({ labelMode }: { labelMode: LabelMode }) => {
  const act = useRef<Group>(null)
  const sodium = useRef<Group>(null)
  const chlorine = useRef<Group>(null)
  const electron = useRef<Mesh>(null)
  const sodiumOuterShell = useRef<MeshBasicMaterial>(null)
  const hasLabels = labelMode === 'atoms' || labelMode === 'ions'

  useFrame(() => {
    const { progress } = useTimelinePlayback.getState()
    applyActScale(act.current, getActScales(progress).ionic)
    const state = getIonicBondState(progress)
    sodium.current?.position.setX(state.sodiumX)
    chlorine.current?.position.setX(state.chlorineX)
    electron.current?.position.set(...state.electron)
    if (sodiumOuterShell.current) sodiumOuterShell.current.opacity = RING_OPACITY * state.sodiumOuterShellOpacity
  })

  return (
    <group ref={act}>
      <group ref={sodium}>
        <Nucleus protons={SODIUM.protons} neutrons={SODIUM.neutrons} />
        <InnerShells shells={SODIUM_SHELLS.slice(0, -1)} color={BOND_COLORS.donorElectron} />
        <ShellRing radius={ATOM_OUTER_RADIUS} materialRef={sodiumOuterShell} />
        {hasLabels && <ChalkLabel text={labelMode === 'ions' ? 'Na⁺' : 'Na'} position={[0, ATOM_LABEL_Y, 0]} />}
      </group>
      <group ref={chlorine}>
        <Nucleus protons={CHLORINE.protons} neutrons={CHLORINE.neutrons} />
        <InnerShells shells={CHLORINE_SHELLS.slice(0, -1)} color={BOND_COLORS.acceptorElectron} />
        <ShellRing radius={ATOM_OUTER_RADIUS} />
        {getShellElectronPositions(
          CHLORINE_OUTER_ELECTRONS,
          ATOM_OUTER_RADIUS,
          Math.PI + (2 * Math.PI) / (CHLORINE_OUTER_ELECTRONS + 1),
          CHLORINE_OUTER_ELECTRONS + 1,
        ).map((position, slot) => (
          <Electron key={slot} position={position} color={BOND_COLORS.acceptorElectron} />
        ))}
        {hasLabels && <ChalkLabel text={labelMode === 'ions' ? 'Cl⁻' : 'Cl'} position={[0, ATOM_LABEL_Y, 0]} />}
      </group>
      <Electron ref={electron} color={BOND_COLORS.donorElectron} />
    </group>
  )
}

type LatticeActProps = {
  hasLabels: boolean
  isTurning: boolean
}

const LatticeAct = ({ hasLabels, isTurning }: LatticeActProps) => {
  const act = useRef<Group>(null)

  useFrame(() => {
    const { progress } = useTimelinePlayback.getState()
    applyActScale(act.current, getActScales(progress).lattice)
    if (act.current) act.current.rotation.y = LATTICE_BASE_TURN + (isTurning ? getLatticeTurn(progress) : 0)
  })

  return (
    <group ref={act} rotation={[LATTICE_TILT, LATTICE_BASE_TURN, 0]}>
      <CrystalLattice atoms={LATTICE_ATOMS} styles={LATTICE_ION_STYLES} linkDistance={LATTICE_SPACING} />
      {hasLabels && LATTICE_LABELS.map(({ text, position }) => <ChalkLabel key={text} text={text} position={position} />)}
    </group>
  )
}

const CovalentBondAct = ({ hasLabels }: { hasLabels: boolean }) => {
  const act = useRef<Group>(null)
  const hydrogens = useRef<(Group | null)[]>([])
  const oxygenElectrons = useRef<(Mesh | null)[]>([])
  const hydrogenElectrons = useRef<(Mesh | null)[]>([])
  const pairGlows = useRef<(Mesh | null)[]>([])
  const pairGlowMaterials = useRef<(MeshBasicMaterial | null)[]>([])

  useFrame(() => {
    const { progress } = useTimelinePlayback.getState()
    applyActScale(act.current, getActScales(progress).covalent)
    const { bonds, sharedPairGlow } = getWaterState(progress)
    bonds.forEach(({ hydrogen, pairCentre, oxygenElectron, hydrogenElectron }, index) => {
      hydrogens.current[index]?.position.set(...hydrogen)
      oxygenElectrons.current[index]?.position.set(...oxygenElectron)
      hydrogenElectrons.current[index]?.position.set(...hydrogenElectron)
      pairGlows.current[index]?.position.set(...pairCentre)
      const material = pairGlowMaterials.current[index]
      if (material) material.opacity = SHARED_PAIR_GLOW_OPACITY * sharedPairGlow
    })
  })

  return (
    <group ref={act} position={[0, WATER_OFFSET_Y, 0]}>
      <Nucleus protons={OXYGEN.protons} neutrons={OXYGEN.neutrons} />
      <InnerShells shells={OXYGEN_SHELLS.slice(0, -1)} color={BOND_COLORS.acceptorElectron} />
      <ShellRing radius={OXYGEN_OUTER_RADIUS} />
      {OXYGEN_LONE_PAIR_ELECTRONS.map((position, index) => (
        <Electron key={index} position={position} color={BOND_COLORS.acceptorElectron} />
      ))}
      {hasLabels && <ChalkLabel text="O" position={[0, OXYGEN_OUTER_RADIUS + 0.45, 0]} />}
      {WATER_BOND_DIRECTIONS.map((direction, index) => (
        <Fragment key={index}>
          <group
            ref={(group) => {
              hydrogens.current[index] = group
            }}
          >
            <Nucleus protons={HYDROGEN.protons} neutrons={HYDROGEN.neutrons} />
            <ShellRing radius={HYDROGEN_SHELL_RADIUS} />
            {hasLabels && (
              <ChalkLabel
                text="H"
                position={direction.map((value) => value * (HYDROGEN_SHELL_RADIUS + 0.4)) as Vector3Tuple}
              />
            )}
          </group>
          <Electron
            ref={(mesh) => {
              oxygenElectrons.current[index] = mesh
            }}
            color={BOND_COLORS.acceptorElectron}
          />
          <Electron
            ref={(mesh) => {
              hydrogenElectrons.current[index] = mesh
            }}
            color={BOND_COLORS.donorElectron}
          />
          <mesh
            ref={(mesh) => {
              pairGlows.current[index] = mesh
            }}
          >
            <sphereGeometry args={[0.34, 24, 24]} />
            <meshBasicMaterial
              ref={(material) => {
                pairGlowMaterials.current[index] = material
              }}
              color={BOND_COLORS.sharedPair}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
        </Fragment>
      ))}
    </group>
  )
}

export const ChemicalBondsScene = () => {
  const labelMode = useTimelinePlayback((state) => getLabelMode(state.progress))
  const isReducedMotion = usePrefersReducedMotion()

  return (
    <SceneCanvas camera={{ position: [0, 0, 14], fov: 40 }} dpr={[1, 2]} gl={{ alpha: true }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 8]} intensity={1.6} />
      <Bounds fit clip observe margin={1}>
        <mesh visible={false}>
          <boxGeometry args={[FRAME_WIDTH, FRAME_HEIGHT, 1]} />
        </mesh>
      </Bounds>
      <IonicBondAct labelMode={labelMode} />
      <LatticeAct hasLabels={labelMode === 'lattice'} isTurning={!isReducedMotion} />
      <CovalentBondAct hasLabels={labelMode === 'water'} />
      <OrbitControls makeDefault enablePan={false} />
    </SceneCanvas>
  )
}
