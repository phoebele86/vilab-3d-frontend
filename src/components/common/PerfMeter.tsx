import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import type { WebGLRenderer } from 'three'

import { summarizeFrames, type FrameSummary } from '@/lib/perfStats'

export const MEASURE_SECONDS = 10
const REPORT_INTERVAL_MS = 500

export type SceneInfo = {
  sceneReadyMs: number
  sincePageStartMs: number
  gpu: string | null
  pixelRatio: number
  canvasSize: string
}

export type FrameReport = FrameSummary & {
  elapsedSeconds: number
  drawCalls: number
  triangles: number
  isDone: boolean
}

type PerfMeterProps = {
  onReady: (scene: SceneInfo) => void
  onFrames: (report: FrameReport) => void
}

type RunState = {
  mountedAt: number
  readyAt: number | null
  frameTimes: number[]
  lastReportAt: number
  isDone: boolean
}

const readGpu = (gl: WebGLRenderer) => {
  const context = gl.getContext()
  const extension = context.getExtension('WEBGL_debug_renderer_info')
  return extension ? String(context.getParameter(extension.UNMASKED_RENDERER_WEBGL)) : null
}

export const PerfMeter = ({ onReady, onFrames }: PerfMeterProps) => {
  const gl = useThree((state) => state.gl)
  const size = useThree((state) => state.size)
  const run = useRef<RunState>({ mountedAt: 0, readyAt: null, frameTimes: [], lastReportAt: 0, isDone: false })

  useEffect(() => {
    run.current.mountedAt = performance.now()
  }, [])

  useFrame((_, delta) => {
    const state = run.current
    if (state.isDone) return
    const now = performance.now()

    if (state.readyAt === null) {
      if (gl.info.render.calls === 0) return
      state.readyAt = now
      onReady({
        sceneReadyMs: Math.round(now - state.mountedAt),
        sincePageStartMs: Math.round(now),
        gpu: readGpu(gl),
        pixelRatio: gl.getPixelRatio(),
        canvasSize: `${Math.round(size.width)}×${Math.round(size.height)}`,
      })
      return
    }

    state.frameTimes.push(delta * 1000)
    const elapsedSeconds = (now - state.readyAt) / 1000
    state.isDone = elapsedSeconds >= MEASURE_SECONDS
    if (!state.isDone && now - state.lastReportAt < REPORT_INTERVAL_MS) return
    state.lastReportAt = now
    const summary = summarizeFrames(state.frameTimes)
    if (!summary) return
    onFrames({
      ...summary,
      elapsedSeconds: Math.min(elapsedSeconds, MEASURE_SECONDS),
      drawCalls: gl.info.render.calls,
      triangles: gl.info.render.triangles,
      isDone: state.isDone,
    })
  })

  return null
}
