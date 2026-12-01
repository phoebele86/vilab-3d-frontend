import { create } from 'zustand'

type PlaybackState = {
  progress: number
  isPlaying: boolean
  speed: number
  play: () => void
  pause: () => void
  restart: () => void
  seek: (progress: number) => void
  setSpeed: (speed: number) => void
  advance: (deltaSeconds: number, durationSeconds: number) => void
}

export const useTimelinePlayback = create<PlaybackState>()((set) => ({
  progress: 0,
  isPlaying: false,
  speed: 1,
  play: () => set(({ progress }) => ({ isPlaying: true, progress: progress >= 1 ? 0 : progress })),
  pause: () => set({ isPlaying: false }),
  restart: () => set({ progress: 0, isPlaying: true }),
  seek: (progress) => set({ progress, isPlaying: false }),
  setSpeed: (speed) => set({ speed }),
  advance: (deltaSeconds, durationSeconds) =>
    set(({ progress, speed }) => {
      const next = Math.min(1, progress + (deltaSeconds * speed) / durationSeconds)
      return { progress: next, isPlaying: next < 1 }
    }),
}))
