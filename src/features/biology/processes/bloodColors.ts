import { clamp01 } from '@/engines/timeline/stages'

export const BLOOD_COLORS = {
  oxygenPoor: '#8b2f6b',
  oxygenRich: '#ff3b30',
} as const

const toChannels = (hex: string) => [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))

const toHex = (channels: readonly number[]) =>
  `#${channels.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`

export const mixColors = (from: string, to: string, amount: number) => {
  const target = toChannels(to)
  return toHex(toChannels(from).map((channel, index) => channel + (target[index] - channel) * clamp01(amount)))
}

export const getBloodColor = (oxygenation: number) =>
  mixColors(BLOOD_COLORS.oxygenPoor, BLOOD_COLORS.oxygenRich, oxygenation)
