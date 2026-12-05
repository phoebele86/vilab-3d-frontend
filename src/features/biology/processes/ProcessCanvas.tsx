import { Bounds, OrbitControls } from '@react-three/drei'
import type { ReactNode } from 'react'
import type { Vector3Tuple } from 'three'

import { SceneCanvas, SceneLabel } from '@/components/common/SceneCanvas'

export type SceneFrame = {
  centre: Vector3Tuple
  size: Vector3Tuple
}

type ProcessCanvasProps = {
  frame: SceneFrame
  children: ReactNode
}

export const ProcessCanvas = ({ frame, children }: ProcessCanvasProps) => (
  <SceneCanvas camera={{ position: [0, 0, 14], fov: 40 }} dpr={[1, 2]} gl={{ alpha: true }}>
    <ambientLight intensity={0.8} />
    <directionalLight position={[4, 6, 8]} intensity={1.5} />
    <Bounds fit clip observe margin={1}>
      <mesh visible={false} position={frame.centre}>
        <boxGeometry args={frame.size} />
      </mesh>
    </Bounds>
    {children}
    <OrbitControls makeDefault enablePan={false} />
  </SceneCanvas>
)

type ProcessLabelProps = {
  text: string
  position: Vector3Tuple
}

export const ProcessLabel = ({ text, position }: ProcessLabelProps) => (
  <SceneLabel position={position} center zIndexRange={[10, 0]}>
    <span className="pointer-events-none rounded bg-board-deep/60 px-1.5 font-chalk text-sm whitespace-nowrap text-chalk chalk-glow sm:text-base">
      {text}
    </span>
  </SceneLabel>
)
