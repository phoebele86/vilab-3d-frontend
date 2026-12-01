import { processesText } from '@/features/biology/processes/locale'
import { particlesText } from '@/features/chemistry/particles/locale'
import { reactionsText } from '@/features/chemistry/reactions/locale'
import { structuresText } from '@/features/chemistry/structures/locale'
import { astronomyText } from '@/features/physics/astronomy/locale'
import { electricityText } from '@/features/physics/electricity/locale'
import { mechanicsText } from '@/features/physics/mechanics/locale'
import { opticsText } from '@/features/physics/optics/locale'
import { wavesText } from '@/features/physics/waves/locale'

// Each scenario pack keeps its text next to its code; this merges them under `scenarios.<scenario id>`.
export const scenarioText = {
  vi: {
    ...opticsText.vi,
    ...mechanicsText.vi,
    ...electricityText.vi,
    ...wavesText.vi,
    ...astronomyText.vi,
    ...particlesText.vi,
    ...structuresText.vi,
    ...reactionsText.vi,
    ...processesText.vi,
  },
  en: {
    ...opticsText.en,
    ...mechanicsText.en,
    ...electricityText.en,
    ...wavesText.en,
    ...astronomyText.en,
    ...particlesText.en,
    ...structuresText.en,
    ...reactionsText.en,
    ...processesText.en,
  },
}
