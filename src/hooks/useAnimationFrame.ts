import { useEffect, useRef } from 'react'

export const useAnimationFrame = (onFrame: (deltaSeconds: number) => void, isActive: boolean) => {
  const callback = useRef(onFrame)

  useEffect(() => {
    callback.current = onFrame
  }, [onFrame])

  useEffect(() => {
    if (!isActive) return
    let frame = 0
    let previous = performance.now()
    const loop = (now: number) => {
      // Cap the step so a background tab does not jump the simulation forward.
      callback.current(Math.min((now - previous) / 1000, 0.1))
      previous = now
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [isActive])
}
