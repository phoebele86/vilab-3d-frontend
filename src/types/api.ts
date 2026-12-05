import type { components } from '@/lib/api-types'

type Schemas = components['schemas']

export type LocalizedText = Schemas['LocalizedText']
export type LessonSummary = Schemas['LessonSummary']
export type LessonDetail = Schemas['LessonDetail']
export type LessonModel = Schemas['Model3DOut']
export type ModelStructure = Schemas['Structure']
export type MoleculeSummary = Schemas['MoleculeSummary']
export type MoleculeDetail = Schemas['MoleculeDetail']
export type MoleculeStructure = Schemas['MoleculeStructure']
export type ReactionDetail = Schemas['ReactionDetail']
export type Vector3Tuple = Schemas['Vector3']
export type BondTuple = Schemas['Bond']
export type ChatRequest = Schemas['ChatRequest']
export type ChatTurn = Schemas['ChatTurn']
export type ChatSource = Schemas['ChatSource']
export type ChatAction = Schemas['ChatStreamPayloads']['action']
export type LabContext = Schemas['LabContext']
export type LabParameter = Schemas['LabParameter']
export type ChatMode = NonNullable<ChatRequest['mode']>
export type ChatLanguage = NonNullable<ChatRequest['language']>
