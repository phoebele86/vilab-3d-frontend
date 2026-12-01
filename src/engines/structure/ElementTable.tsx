import { useTranslation } from 'react-i18next'

import { getElementFacts } from '@/engines/structure/elementFacts'
import { getElementStyle, ROMAN_NUMERALS } from '@/engines/structure/elements'
import type { MoleculeStructure } from '@/types/api'

type ElementTableProps = {
  structure: MoleculeStructure
  showValence: boolean
}

export const ElementTable = ({ structure, showValence }: ElementTableProps) => {
  const { t } = useTranslation()

  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="border-b-2 border-grid-strong text-sm text-ink-soft">
          <th className="py-2 font-semibold">{t('engines.structure.element')}</th>
          <th className="py-2 font-semibold">{t('engines.structure.atomCount')}</th>
          <th className="py-2 font-semibold">
            {showValence ? t('engines.structure.bondCountWithValence') : t('engines.structure.bondCount')}
          </th>
        </tr>
      </thead>
      <tbody>
        {getElementFacts(structure).map(({ symbol, count, bondsPerAtom }) => (
          <tr key={symbol} className="border-b border-grid-strong">
            <td className="py-2">
              <span
                aria-hidden="true"
                className="mr-2 inline-block size-3 rounded-full align-middle"
                style={{ backgroundColor: getElementStyle(symbol).color }}
              />
              {symbol} ({getElementStyle(symbol).name})
            </td>
            <td className="py-2 font-semibold">{count}</td>
            <td className="py-2 font-semibold">
              {bondsPerAtom}
              {showValence && ` (${ROMAN_NUMERALS.at(bondsPerAtom)})`}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
