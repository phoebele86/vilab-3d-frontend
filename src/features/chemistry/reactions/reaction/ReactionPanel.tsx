import { Alert, Button, Input, Space } from 'antd'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { EquationText } from '@/engines/structure/Formula'
import type { TimelineViewProps } from '@/engines/timeline/types'
import { useChemistryErrorMessage, useReaction } from '@/features/chemistry/queries'
import { readEquations, useReactionEquation } from '@/features/chemistry/reactions/reaction/reactionStore'

export const ReactionPanel = ({ config }: TimelineViewProps) => {
  const { t } = useTranslation()
  const getErrorMessage = useChemistryErrorMessage()
  const presets = readEquations(config)
  const initialEquation = presets.at(0) ?? 'H2 + O2 -> H2O'
  const { equation, setEquation } = useReactionEquation()
  const [draft, setDraft] = useState(initialEquation)
  const { data: reaction, error, isFetching } = useReaction(equation)

  useEffect(() => {
    setEquation(initialEquation)
  }, [initialEquation, setEquation])

  const submit = (value: string) => {
    setDraft(value)
    setEquation(value.trim())
  }

  return (
    <>
      <section>
        <h2 className="m-0 text-lg font-bold text-purple-ink">{t('scenarios.reaction.choose')}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {presets.map((preset) => (
            <Button key={preset} size="small" type={preset === equation ? 'primary' : 'default'} onClick={() => submit(preset)}>
              <EquationText value={preset} />
            </Button>
          ))}
        </div>
        <p className="mt-4 mb-2 text-sm font-semibold text-ink-soft">{t('scenarios.reaction.custom')}</p>
        <Space.Compact className="w-full">
          <Input
            value={draft}
            onChange={({ target }) => setDraft(target.value)}
            onPressEnter={() => submit(draft)}
            placeholder={t('scenarios.reaction.placeholder')}
            aria-label={t('scenarios.reaction.inputLabel')}
          />
          <Button type="primary" loading={isFetching} onClick={() => submit(draft)}>
            {t('scenarios.reaction.simulate')}
          </Button>
        </Space.Compact>
      </section>

      {error && <Alert type="warning" showIcon message={getErrorMessage(error)} />}

      {reaction && (
        <section aria-live="polite">
          <h2 className="m-0 text-lg font-bold text-purple-ink">{t('scenarios.reaction.balanced')}</h2>
          <EquationText value={reaction.balanced} className="mt-2 block text-2xl font-semibold text-ink" />
        </section>
      )}
    </>
  )
}
