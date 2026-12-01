import type { ComponentType } from 'react'

import type { LabProps } from '@/types/lab'

// A structure scenario builds its own atoms (from the API or generated in code) and composes the engine parts.
export type StructureScenario = {
  id: string
  Lab: ComponentType<LabProps>
}
