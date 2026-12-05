import { describe, expect, it } from 'vitest'

import { BLOOD_COLORS, getBloodColor, mixColors } from '@/features/biology/processes/bloodColors'

describe('blood colours', () => {
  it('mixes two hex colours channel by channel', () => {
    expect(mixColors('#000000', '#ffffff', 0)).toBe('#000000')
    expect(mixColors('#000000', '#ffffff', 0.5)).toBe('#808080')
    expect(mixColors('#102030', '#304050', 1)).toBe('#304050')
    expect(mixColors('#102030', '#304050', 3)).toBe('#304050')
  })

  it('runs from oxygen-poor to oxygen-rich blood', () => {
    expect(getBloodColor(0)).toBe(BLOOD_COLORS.oxygenPoor)
    expect(getBloodColor(1)).toBe(BLOOD_COLORS.oxygenRich)
    expect(getBloodColor(-1)).toBe(BLOOD_COLORS.oxygenPoor)
  })
})
