import { CatmullRomCurve3, Vector3, type Vector3Tuple } from 'three'

import { clamp01 } from '@/engines/timeline/stages'

export type FlowSection<Key extends string = string> = {
  key: Key
  points: readonly Vector3Tuple[]
  speed?: number
}

export type FlowSectionRange<Key extends string = string> = {
  key: Key
  start: number
  end: number
}

export type FlowPath<Key extends string = string> = {
  points: readonly Vector3Tuple[]
  times: readonly number[]
  isClosed: boolean
  sections: readonly FlowSectionRange<Key>[]
}

export const wrap01 = (value: number) => value - Math.floor(value)

export const lerp = (from: number, to: number, amount: number) => from * (1 - amount) + to * amount

export const getWindow = (phase: number, start: number, end: number) => clamp01((phase - start) / (end - start))

export const getDistance = (a: Vector3Tuple, b: Vector3Tuple) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

export const lerpPoint = (from: Vector3Tuple, to: Vector3Tuple, amount: number): Vector3Tuple => [
  lerp(from[0], to[0], amount),
  lerp(from[1], to[1], amount),
  lerp(from[2], to[2], amount),
]

const getRunningTotals = (values: readonly number[]) =>
  values.reduce(
    (totals, value) => {
      totals.push((totals.at(-1) ?? 0) + value)
      return totals
    },
    [0],
  )

const getFirstIndices = (sections: readonly FlowSection[]) => getRunningTotals(sections.map(({ points }) => points.length))

export const createFlowPath = <Key extends string>(
  sections: readonly FlowSection<Key>[],
  isClosed = false,
): FlowPath<Key> => {
  const openPoints = sections.flatMap(({ points }) => points)
  const points = isClosed ? [...openPoints, openPoints[0]] : openPoints
  const speeds = sections.flatMap(({ points: sectionPoints, speed = 1 }) => sectionPoints.map(() => speed))
  const totals = getRunningTotals(points.slice(1).map((point, index) => getDistance(points[index], point) / speeds[index]))
  const total = totals.at(-1) ?? 0
  const times = totals.map((value) => (total > 0 ? value / total : 0))
  const firstIndices = getFirstIndices(sections)

  return {
    points,
    times,
    isClosed,
    sections: sections.map(({ key }, index) => ({
      key,
      start: times[firstIndices[index]],
      end: index === sections.length - 1 ? 1 : times[firstIndices[index + 1]],
    })),
  }
}

const toTime = ({ isClosed }: FlowPath, fraction: number) => (isClosed ? wrap01(fraction) : clamp01(fraction))

export const getFlowPoint = (path: FlowPath, fraction: number): Vector3Tuple => {
  const { points, times } = path
  if (points.length < 2) return points[0] ?? [0, 0, 0]
  const time = toTime(path, fraction)
  const next = times.findIndex((value) => value > time)
  const index = next < 0 ? times.length - 2 : Math.max(0, next - 1)
  const span = times[index + 1] - times[index]
  return lerpPoint(points[index], points[index + 1], span > 0 ? (time - times[index]) / span : 0)
}

export const getFlowSection = <Key extends string>(path: FlowPath<Key>, fraction: number) => {
  const time = toTime(path, fraction)
  const section = path.sections.find(({ end }) => time <= end) ?? path.sections[path.sections.length - 1]
  const span = section.end - section.start
  return { key: section.key, phase: span > 0 ? clamp01((time - section.start) / span) : 0 }
}

export const getSectionFraction = <Key extends string>(path: FlowPath<Key>, key: Key, phase: number) => {
  const section = path.sections.find((range) => range.key === key)
  return section ? lerp(section.start, section.end, phase) : 0
}

export const getParticleFractions = (count: number, shift = 0) =>
  Array.from({ length: count }, (_, index) => wrap01(index / count + shift))

const getDistanceToSegment = (point: Vector3Tuple, from: Vector3Tuple, to: Vector3Tuple) => {
  const along = to.map((value, axis) => value - from[axis])
  const lengthSquared = along.reduce((sum, value) => sum + value * value, 0)
  const amount =
    lengthSquared > 0
      ? clamp01(along.reduce((sum, value, axis) => sum + value * (point[axis] - from[axis]), 0) / lengthSquared)
      : 0
  return getDistance(point, lerpPoint(from, to, amount))
}

export const getDistanceToPath = ({ points }: FlowPath, point: Vector3Tuple) =>
  Math.min(...points.slice(1).map((to, index) => getDistanceToSegment(point, points[index], to)))

export const smoothSections = <Key extends string>(
  sections: readonly FlowSection<Key>[],
  isClosed: boolean,
  samplesPerSpan: number,
): FlowSection<Key>[] => {
  const controls = sections.flatMap(({ points }) => points)
  const curve = new CatmullRomCurve3(
    controls.map((point) => new Vector3(...point)),
    isClosed,
    'centripetal',
  )
  const spanCount = isClosed ? controls.length : controls.length - 1
  const sample = (span: number, step: number): Vector3Tuple => {
    const { x, y, z } = curve.getPoint((span + step / samplesPerSpan) / spanCount)
    return [x, y, z]
  }
  const firstIndices = getFirstIndices(sections)

  return sections.map((section, index) => {
    const spans = Array.from(
      { length: firstIndices[index + 1] - firstIndices[index] },
      (_, offset) => firstIndices[index] + offset,
    ).filter((span) => span < spanCount)
    const points = spans.flatMap((span) => Array.from({ length: samplesPerSpan }, (_, step) => sample(span, step)))
    const isOpenEnd = !isClosed && index === sections.length - 1
    return { ...section, points: isOpenEnd ? [...points, controls[controls.length - 1]] : points }
  })
}

export const getSectionLines = <Key extends string>(sections: readonly FlowSection<Key>[], isClosed: boolean) =>
  sections.map(({ key, points }, index) => {
    const next = sections.at(index + 1)?.points[0] ?? (isClosed ? sections[0].points[0] : undefined)
    return { key, points: next ? [...points, next] : [...points] }
  })
