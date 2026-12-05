import type { ReactNode } from 'react'

import type { LessonModel } from '@/types/api'

export type LabProps = {
  model: LessonModel
  lessonLabel: string
  toolbar?: ReactNode
  assistant?: ReactNode
}
