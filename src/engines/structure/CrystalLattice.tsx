import { useLayoutEffect, useMemo, useRef } from 'react'
import { Matrix4, type InstancedMesh, type Vector3Tuple } from 'three'

import { getElementStyle } from '@/engines/structure/elements'
import { getLatticeLinks, type LatticeAtom } from '@/engines/structure/latticeGeometry'

export type LatticeSpeciesStyle = {
  color: string
  radius: number
}

const MATRIX = new Matrix4()

type SpeciesInstancesProps = {
  positions: Vector3Tuple[]
  style: LatticeSpeciesStyle
}

const SpeciesInstances = ({ positions, style }: SpeciesInstancesProps) => {
  const mesh = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    const instances = mesh.current
    if (!instances) return
    positions.forEach(([x, y, z], index) => instances.setMatrixAt(index, MATRIX.makeTranslation(x, y, z)))
    instances.instanceMatrix.needsUpdate = true
    instances.computeBoundingBox()
    instances.computeBoundingSphere()
  }, [positions])

  return (
    <instancedMesh key={positions.length} ref={mesh} args={[undefined, undefined, positions.length]}>
      <sphereGeometry args={[style.radius, 24, 24]} />
      <meshStandardMaterial color={style.color} roughness={0.35} />
    </instancedMesh>
  )
}

type LatticeLinesProps = {
  atoms: readonly LatticeAtom[]
  distance: number
}

const LatticeLines = ({ atoms, distance }: LatticeLinesProps) => {
  const vertices = useMemo(
    () =>
      new Float32Array(
        getLatticeLinks(atoms, distance).flatMap(([a, b]) => [...atoms[a].position, ...atoms[b].position]),
      ),
    [atoms, distance],
  )

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[vertices, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#eef1e8" transparent opacity={0.35} />
    </lineSegments>
  )
}

type CrystalLatticeProps = {
  atoms: readonly LatticeAtom[]
  styles?: Partial<Record<string, LatticeSpeciesStyle>>
  linkDistance?: number
}

export const CrystalLattice = ({ atoms, styles = {}, linkDistance }: CrystalLatticeProps) => {
  const groups = useMemo(
    () =>
      [...new Set(atoms.map(({ species }) => species))].map((species) => ({
        species,
        positions: atoms.filter((atom) => atom.species === species).map(({ position }) => position),
      })),
    [atoms],
  )

  return (
    <group>
      {groups.map(({ species, positions }) => (
        <SpeciesInstances key={species} positions={positions} style={styles[species] ?? getElementStyle(species)} />
      ))}
      {linkDistance !== undefined && <LatticeLines atoms={atoms} distance={linkDistance} />}
    </group>
  )
}
