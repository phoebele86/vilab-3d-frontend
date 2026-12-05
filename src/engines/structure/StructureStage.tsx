import { Bounds, OrbitControls } from '@react-three/drei'
import type { ReactNode } from 'react'

import { SceneCanvas } from '@/components/common/SceneCanvas'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

type StructureStageProps = {
  fitKey: string
  margin?: number
  autoRotate?: boolean
  children: ReactNode
}

export const StructureStage = ({ fitKey, margin = 2.2, autoRotate = true, children }: StructureStageProps) => {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <SceneCanvas camera={{ position: [0, 0, 6], fov: 40 }} dpr={[1, 2]} gl={{ alpha: true }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 8]} intensity={1.6} />
      <Bounds key={fitKey} fit clip margin={margin}>
        {children}
      </Bounds>
      <OrbitControls makeDefault autoRotate={autoRotate && !reducedMotion} autoRotateSpeed={1.2} enablePan={false} />
    </SceneCanvas>
  )
}
