import { create } from 'zustand'

type ClockState = {
  time: number
  isRunning: boolean
  speed: number
  play: () => void
  pause: () => void
  reset: () => void
  setSpeed: (speed: number) => void
  advance: (deltaSeconds: number, durationSeconds: number) => void
}

export const useSimulationClock = create<ClockState>()((set) => ({
  time: 0,
  isRunning: false,
  speed: 1,
  play: () => set({ isRunning: true }),
  pause: () => set({ isRunning: false }),
  reset: () => set({ time: 0, isRunning: false }),
  setSpeed: (speed) => set({ speed }),
  advance: (deltaSeconds, durationSeconds) =>
    set(({ time, speed }) => {
      const next = Math.min(durationSeconds, time + deltaSeconds * speed)
      return { time: next, isRunning: next < durationSeconds }
    }),
}))
