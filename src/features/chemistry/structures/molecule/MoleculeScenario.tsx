import { Alert, Radio, Switch } from 'antd'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { SceneNotice } from '@/components/common/SceneNotice'
import { LabShell } from '@/components/layout/LabShell'
import { ElementTable } from '@/engines/structure/ElementTable'
import { Formula } from '@/engines/structure/Formula'
import { StructureModel } from '@/engines/structure/StructureModel'
import { StructureStage } from '@/engines/structure/StructureStage'
import { useChemistryErrorMessage, useMolecule } from '@/features/chemistry/queries'
import { useLocalizedText } from '@/hooks/useLocalizedText'
import type { LabProps } from '@/types/lab'

const readFormulas = (config: Record<string, unknown>) =>
  Array.isArray(config.formulas) ? config.formulas.filter((item): item is string => typeof item === 'string') : []

export const MoleculeScenario = ({ model, lessonLabel, toolbar, assistant }: LabProps) => {
  const { t } = useTranslation()
  const localize = useLocalizedText()
  const getErrorMessage = useChemistryErrorMessage()
  const formulas = readFormulas(model.config)
  // Bond count equals valence only for the common substances listed in the lesson
  const showValence = model.config.showValence === true
  const [selected, setSelected] = useState(formulas.at(0) ?? 'H2O')
  const [showLabels, setShowLabels] = useState(true)
  const { data: molecule, error, isPending } = useMolecule(selected)

  const scene = molecule ? (
    <StructureStage fitKey={molecule.formula}>
      <StructureModel structure={molecule.structure} showLabels={showLabels} />
    </StructureStage>
  ) : (
    <SceneNotice text={isPending ? t('engines.structure.loading') : t('engines.structure.failed')} />
  )

  const panel = (
    <div className="space-y-7">
      <section>
        <h2 className="m-0 text-lg font-bold text-purple-ink">{t('scenarios.molecule.choose')}</h2>
        <Radio.Group
          className="mt-3 flex flex-wrap gap-y-2"
          optionType="button"
          value={selected}
          onChange={({ target }) => setSelected(target.value)}
          options={formulas.map((formula) => ({ label: <Formula value={formula} />, value: formula }))}
        />
        <label className="mt-4 flex cursor-pointer items-center gap-3 text-ink-soft">
          <Switch size="small" checked={showLabels} onChange={setShowLabels} />
          {t('engines.structure.showSymbols')}
        </label>
      </section>

      {error && <Alert type="warning" showIcon message={getErrorMessage(error)} />}

      {molecule && (
        <section aria-live="polite">
          <h2 className="m-0 text-2xl font-bold text-ink">
            <Formula value={molecule.formula} />
          </h2>
          <p className="mt-1 mb-5 text-ink-soft">{localize(molecule.name)}</p>
          <ElementTable structure={molecule.structure} showValence={showValence} />
          <p className="mt-4 mb-0 text-sm text-ink-soft">{t('engines.structure.bondHint')}</p>
        </section>
      )}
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
