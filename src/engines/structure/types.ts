import type { ComponentType } from 'react'

import type { LabProps } from '@/types/lab'

export type StructureScenario = {
  id: string
  Lab: ComponentType<LabProps>
}
