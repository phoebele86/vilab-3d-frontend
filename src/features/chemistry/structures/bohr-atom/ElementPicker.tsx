import { Button } from 'antd'
import { useTranslation } from 'react-i18next'

import { getAtom, getPeriodicPosition, type ElementSymbol } from '@/engines/structure/atomicStructure'

type ElementPickerProps = {
  elements: readonly ElementSymbol[]
  selected: ElementSymbol
  labelId: string
  onSelect: (symbol: ElementSymbol) => void
}

export const ElementPicker = ({ elements, selected, labelId, onSelect }: ElementPickerProps) => {
  const { t } = useTranslation()

  return (
    <div role="group" aria-labelledby={labelId} className="mt-3 grid grid-cols-8 gap-1.5">
      {elements.map((symbol) => {
        const { period, group } = getPeriodicPosition(getAtom(symbol).protons)
        const name = t(`scenarios.bohr-atom.elements.${symbol}`)
        return (
          <Button
            key={symbol}
            size="small"
            type={symbol === selected ? 'primary' : 'default'}
            aria-pressed={symbol === selected}
            aria-label={`${name} (${symbol})`}
            title={name}
            className="px-0"
            style={{ gridRow: period, gridColumn: group }}
            onClick={() => onSelect(symbol)}
          >
            {symbol}
          </Button>
        )
      })}
    </div>
  )
}
