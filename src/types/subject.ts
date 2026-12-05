export type SubjectKey = 'physics' | 'chemistry' | 'biology'

export type LabView = SubjectKey | 'all'

export type Subject = {
  key: SubjectKey
  chalkColor: string
  textChalkClass: string
  textInkClass: string
  borderInkClass: string
}
