import { Html } from '@react-three/drei'
import { Canvas, type CanvasProps } from '@react-three/fiber'
import { createContext, useContext, useRef, useState, type ComponentProps, type RefObject } from 'react'

import { PerfMeter, type FrameReport, type SceneInfo } from '@/components/common/PerfMeter'
import { PerfOverlay } from '@/components/common/PerfOverlay'

const LabelLayerContext = createContext<RefObject<HTMLDivElement | null> | null>(null)

type PerfState = {
  run: number
  scene: SceneInfo | null
  frames: FrameReport | null
}

const INITIAL_PERF: PerfState = { run: 0, scene: null, frames: null }

export const SceneCanvas = ({ children, ...canvasProps }: CanvasProps) => {
  const labelLayer = useRef<HTMLDivElement>(null)
  const isPerfMode = new URLSearchParams(window.location.search).has('perf')
  const [perf, setPerf] = useState(INITIAL_PERF)

  return (
    <div className="relative h-full w-full">
      <LabelLayerContext value={labelLayer}>
        <Canvas {...canvasProps}>
          {children}
          {isPerfMode && (
            <PerfMeter
              key={perf.run}
              onReady={(scene) => setPerf((current) => ({ ...current, scene: current.scene ?? scene }))}
              onFrames={(frames) => setPerf((current) => ({ ...current, frames }))}
            />
          )}
        </Canvas>
      </LabelLayerContext>
      <div ref={labelLayer} className="pointer-events-none absolute inset-0 overflow-hidden" />
      {isPerfMode && (
        <PerfOverlay
          scene={perf.scene}
          frames={perf.frames}
          onRestart={() => setPerf((current) => ({ ...current, run: current.run + 1, frames: null }))}
        />
      )}
    </div>
  )
}

export const SceneLabel = (props: ComponentProps<typeof Html>) => {
  const labelLayer = useContext(LabelLayerContext)
  return <Html {...props} portal={(labelLayer ?? undefined) as RefObject<HTMLElement> | undefined} />
}
