import { create } from 'zustand'

// The equation is shared by the panel that picks it and the scene that animates it.
type ReactionEquationState = {
  equation: string | null
  setEquation: (equation: string) => void
}

export const useReactionEquation = create<ReactionEquationState>()((set) => ({
  equation: null,
  setEquation: (equation) => set({ equation }),
}))

export const readEquations = (config: Record<string, unknown>) =>
  Array.isArray(config.equations) ? config.equations.filter((item): item is string => typeof item === 'string') : []
