import { useTranslation } from 'react-i18next'

type Translate = (key: string, options?: Record<string, unknown>) => string

// Scenario ids come from the database, so these keys are checked by scenarioText.test.ts instead of the compiler.
export const useScenarioText = (scenarioId: string) => {
  const { t, i18n } = useTranslation()
  const translate = t as unknown as Translate

  return {
    text: (path: string, options?: Record<string, unknown>) => translate(`scenarios.${scenarioId}.${path}`, options),
    hasText: (path: string) => i18n.exists(`scenarios.${scenarioId}.${path}`),
  }
}
