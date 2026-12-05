import { useTranslation } from 'react-i18next'

import { useTimelinePlayback } from '@/engines/timeline/playbackStore'
import {
  AIR_COMPOSITION,
  countMoleculesInAlveolus,
  GAS_COLORS,
  getAirColumn,
  MOLECULE_COUNTS,
  PERCENT_PER_MOLECULE,
} from '@/features/biology/processes/alveolar-gas-exchange/gasExchangeTimeline'
import { BLOOD_COLORS } from '@/features/biology/processes/bloodColors'
import { useNumberFormat } from '@/hooks/useNumberFormat'

const LEGEND = [
  { key: 'oxygen', color: GAS_COLORS.oxygen },
  { key: 'carbonDioxide', color: GAS_COLORS.carbonDioxide },
  { key: 'oxygenPoorCell', color: BLOOD_COLORS.oxygenPoor },
  { key: 'oxygenRichCell', color: BLOOD_COLORS.oxygenRich },
] as const

const AIR_COLUMNS = ['inhaled', 'exhaled'] as const
const GAS_ROWS = ['oxygen', 'carbonDioxide'] as const
const WATER_VAPOUR = { inhaled: 'less', exhaled: 'more' } as const

export const AlveolarGasExchangeDetails = () => {
  const { t } = useTranslation()
  const formatNumber = useNumberFormat()
  const airColumn = useTimelinePlayback((state) => getAirColumn(state.progress))
  const oxygen = useTimelinePlayback((state) => countMoleculesInAlveolus(state.progress).oxygen)
  const carbonDioxide = useTimelinePlayback((state) => countMoleculesInAlveolus(state.progress).carbonDioxide)
  const getColumnClass = (column: (typeof AIR_COLUMNS)[number]) =>
    column === airColumn ? 'bg-white/70 font-bold text-purple-ink' : ''

  return (
    <section className="space-y-5">
      <div>
        <h2 className="m-0 text-lg font-bold text-purple-ink">{t('scenarios.alveolar-gas-exchange.legend.title')}</h2>
        <ul className="m-0 mt-3 list-none space-y-2 p-0 text-sm text-ink">
          {LEGEND.map(({ key, color }) => (
            <li key={key} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block size-3 shrink-0 rounded-full border border-grid-strong"
                style={{ backgroundColor: color }}
              />
              {t(`scenarios.alveolar-gas-exchange.legend.${key}`)}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="m-0 text-lg font-bold text-purple-ink">
          {t('scenarios.alveolar-gas-exchange.composition.title')}
        </h2>
        <table className="mt-3 w-full border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-grid-strong text-sm text-ink-soft">
              <th className="py-2 font-semibold">{t('scenarios.alveolar-gas-exchange.composition.gas')}</th>
              {AIR_COLUMNS.map((column) => (
                <th key={column} className={`px-2 py-2 font-semibold ${getColumnClass(column)}`}>
                  {t(`scenarios.alveolar-gas-exchange.composition.${column}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {GAS_ROWS.map((gas) => (
              <tr key={gas} className="border-b border-grid-strong">
                <th scope="row" className="py-2 font-normal">
                  {t(`scenarios.alveolar-gas-exchange.composition.${gas}`)}
                </th>
                {AIR_COLUMNS.map((column) => (
                  <td key={column} className={`px-2 py-2 ${getColumnClass(column)}`}>
                    {t('scenarios.alveolar-gas-exchange.composition.approximately', {
                      value: formatNumber(AIR_COMPOSITION[column][gas]),
                    })}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-b border-grid-strong">
              <th scope="row" className="py-2 font-normal">
                {t('scenarios.alveolar-gas-exchange.composition.waterVapour')}
              </th>
              {AIR_COLUMNS.map((column) => (
                <td key={column} className={`px-2 py-2 ${getColumnClass(column)}`}>
                  {t(`scenarios.alveolar-gas-exchange.composition.${WATER_VAPOUR[column]}`)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <p className="m-0 font-semibold text-ink">
        {t('scenarios.alveolar-gas-exchange.inAlveolus', { oxygen, carbonDioxide })}
      </p>

      <div className="space-y-2 text-sm text-ink-soft">
        <p className="m-0">{t('scenarios.alveolar-gas-exchange.diffusionNote')}</p>
        <p className="m-0">
          {t('scenarios.alveolar-gas-exchange.modelNote', {
            percent: formatNumber(PERCENT_PER_MOLECULE),
            inhaled: MOLECULE_COUNTS.inhaled,
            absorbed: MOLECULE_COUNTS.absorbed,
            released: MOLECULE_COUNTS.released,
          })}
        </p>
      </div>
    </section>
  )
}
