import { useMemo, type Ref } from 'react'
import {
  CatmullRomCurve3,
  Color,
  Float32BufferAttribute,
  TubeGeometry,
  Vector3,
  type MeshStandardMaterial,
  type Vector3Tuple,
} from 'three'

import { mixColors } from '@/features/biology/processes/bloodColors'

const RADIAL_SEGMENTS = 12
const MIN_TUBULAR_SEGMENTS = 8

const createTubeGeometry = (points: readonly Vector3Tuple[], radius: number, color: string, endColor?: string) => {
  const curve = new CatmullRomCurve3(
    points.map((point) => new Vector3(...point)),
    false,
    'centripetal',
  )
  const tubularSegments = Math.max(MIN_TUBULAR_SEGMENTS, points.length * 2)
  const geometry = new TubeGeometry(curve, tubularSegments, radius, RADIAL_SEGMENTS, false)
  if (!endColor) return geometry

  const colors = Array.from({ length: tubularSegments + 1 }, (_, ring) =>
    new Color(mixColors(color, endColor, ring / tubularSegments)).toArray(),
  ).flatMap((rgb) => Array.from({ length: RADIAL_SEGMENTS + 1 }, () => rgb).flat())
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  return geometry
}

type FlowTubeProps = {
  points: readonly Vector3Tuple[]
  radius: number
  color: string
  endColor?: string
  opacity?: number
  materialRef?: Ref<MeshStandardMaterial>
}

export const FlowTube = ({ points, radius, color, endColor, opacity = 0.35, materialRef }: FlowTubeProps) => {
  const geometry = useMemo(() => createTubeGeometry(points, radius, color, endColor), [points, radius, color, endColor])

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        ref={materialRef}
        color={endColor ? '#ffffff' : color}
        vertexColors={Boolean(endColor)}
        transparent
        opacity={opacity}
        depthWrite={false}
        roughness={0.5}
      />
    </mesh>
  )
}
