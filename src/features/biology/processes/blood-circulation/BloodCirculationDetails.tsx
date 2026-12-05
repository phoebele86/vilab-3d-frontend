import { useTranslation } from 'react-i18next'

import { useTimelinePlayback } from '@/engines/timeline/playbackStore'
import {
  CIRCULATION_LOOPS,
  getFocusedLoop,
  LOOP_PARTS,
} from '@/features/biology/processes/blood-circulation/bloodCirculationTimeline'
import { BLOOD_COLORS } from '@/features/biology/processes/bloodColors'

const LEGEND = [
  { key: 'oxygenRich', color: BLOOD_COLORS.oxygenRich },
  { key: 'oxygenPoor', color: BLOOD_COLORS.oxygenPoor },
] as const

export const BloodCirculationDetails = () => {
  const { t } = useTranslation()
  const focusedLoop = useTimelinePlayback((state) => getFocusedLoop(state.progress))

  return (
    <section className="space-y-5">
      <div>
        <h2 className="m-0 text-lg font-bold text-purple-ink">{t('scenarios.blood-circulation.legend.title')}</h2>
        <ul className="m-0 mt-3 list-none space-y-2 p-0 text-sm text-ink">
          {LEGEND.map(({ key, color }) => (
            <li key={key} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block size-3 shrink-0 rounded-full border border-grid-strong"
                style={{ backgroundColor: color }}
              />
              {t(`scenarios.blood-circulation.legend.${key}`)}
            </li>
          ))}
        </ul>
      </div>

      {CIRCULATION_LOOPS.map((loop) => (
        <div
          key={loop}
          className={`rounded-md border-2 p-3 ${loop === focusedLoop ? 'border-purple-ink/40 bg-white/70' : 'border-transparent'}`}
        >
          <h3 className="m-0 text-base font-bold text-purple-ink">
            {t(`scenarios.blood-circulation.labels.${loop}Loop`)}
          </h3>
          <p className="mt-2 mb-0 leading-relaxed text-ink">
            {LOOP_PARTS[loop].map((part) => t(`scenarios.blood-circulation.labels.${part}`)).join(' → ')}
          </p>
          <p className="mt-2 mb-0 text-sm text-ink-soft">{t(`scenarios.blood-circulation.exchange.${loop}`)}</p>
        </div>
      ))}

      <div className="space-y-2 text-sm text-ink-soft">
        <p className="m-0">{t('scenarios.blood-circulation.vesselNote')}</p>
        <p className="m-0">{t('scenarios.blood-circulation.schematicNote')}</p>
      </div>
    </section>
  )
}
