import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { LabShell } from '@/components/layout/LabShell'
import { getAtom, getAtomCounts, type AtomCounts, type ElementSymbol } from '@/engines/structure/atomicStructure'
import { BohrAtom } from '@/engines/structure/BohrAtom'
import { PARTICLE_COLORS } from '@/engines/structure/bohrLayout'
import { StructureStage } from '@/engines/structure/StructureStage'
import { readBohrAtomConfig } from '@/features/chemistry/structures/bohr-atom/bohrAtomConfig'
import { ElementPicker } from '@/features/chemistry/structures/bohr-atom/ElementPicker'
import { useLabAction } from '@/hooks/useLabAction'
import { useLocalizedText } from '@/hooks/useLocalizedText'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { usePublishLabContext } from '@/hooks/usePublishLabContext'
import type { LabProps } from '@/types/lab'

type CountRow = {
  key: keyof Omit<AtomCounts, 'shells'>
  color?: string
}

const COUNT_ROWS: CountRow[] = [
  { key: 'protons', color: PARTICLE_COLORS.proton },
  { key: 'neutrons', color: PARTICLE_COLORS.neutron },
  { key: 'electrons', color: PARTICLE_COLORS.electron },
  { key: 'shellCount' },
  { key: 'outerElectrons' },
]

export const BohrAtomScenario = ({ model, lessonLabel, toolbar, assistant }: LabProps) => {
  const { t } = useTranslation()
  const localize = useLocalizedText()
  const isReducedMotion = usePrefersReducedMotion()
  const pickerLabelId = useId()
  const { elements, initialSymbol, showAtomicNumber } = readBohrAtomConfig(model.config)
  const [picked, setPicked] = useState<ElementSymbol | null>(null)
  const atom = getAtom(picked && elements.includes(picked) ? picked : initialSymbol)
  const counts = getAtomCounts(atom)
  const name = t(`scenarios.bohr-atom.elements.${atom.symbol}`)

  usePublishLabContext({
    parameters: [
      { key: 'element', label: t('scenarios.bohr-atom.choose'), kind: 'choice', value: atom.symbol, options: [...elements] },
    ],
    readouts: COUNT_ROWS.map(({ key }) => ({ key, label: t(`scenarios.bohr-atom.counts.${key}`), value: counts[key] })),
  })

  useLabAction((action) => {
    if (action.name !== 'set_parameters') return
    const requested = elements.find((symbol) => symbol === action.values.element)
    if (requested) setPicked(requested)
  })

  const scene = (
    <StructureStage fitKey={`shells-${counts.shellCount}`} margin={1.25} autoRotate={false}>
      <BohrAtom protons={atom.protons} neutrons={atom.neutrons} shells={counts.shells} isSpinning={!isReducedMotion} />
    </StructureStage>
  )

  const panel = (
    <div className="space-y-7">
      <section>
        <h2 id={pickerLabelId} className="m-0 text-lg font-bold text-purple-ink">
          {t('scenarios.bohr-atom.choose')}
        </h2>
        <ElementPicker elements={elements} selected={atom.symbol} labelId={pickerLabelId} onSelect={setPicked} />
      </section>

      <section aria-live="polite">
        <h2 className="m-0 text-2xl font-bold text-ink">
          {name} ({atom.symbol})
        </h2>
        {showAtomicNumber && (
          <p className="mt-1 mb-0 font-semibold text-purple-ink">
            {t('scenarios.bohr-atom.atomicNumber', { value: atom.protons })}
          </p>
        )}
        <table className="mt-4 w-full border-collapse text-left">
          <tbody>
            {COUNT_ROWS.map(({ key, color }) => (
              <tr key={key} className="border-b border-grid-strong">
                <th scope="row" className="py-2 font-normal">
                  {color && (
                    <span
                      aria-hidden="true"
                      className="mr-2 inline-block size-3 rounded-full align-middle"
                      style={{ backgroundColor: color }}
                    />
                  )}
                  {t(`scenarios.bohr-atom.counts.${key}`)}
                </th>
                <td className="py-2 text-right font-semibold">{counts[key]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 mb-0 text-ink">
          {t('scenarios.bohr-atom.shellDistribution', { list: counts.shells.join(', ') })}
        </p>
        <p className="mt-2 mb-0 text-ink">
          {showAtomicNumber
            ? t('scenarios.bohr-atom.elementNote', { count: atom.protons, name: name.toLowerCase() })
            : t('scenarios.bohr-atom.neutral')}
        </p>
      </section>

      <section className="space-y-2 text-sm text-ink-soft">
        <p className="m-0">{t('scenarios.bohr-atom.neutronNote', { name: name.toLowerCase() })}</p>
        <p className="m-0">{t('scenarios.bohr-atom.notToScale')}</p>
      </section>
    </div>
  )

  return (
    <LabShell
      title={localize(model.name)}
      lessonLabel={lessonLabel}
      toolbar={toolbar}
      assistant={assistant}
      scene={scene}
      panel={panel}
    />
  )
}
