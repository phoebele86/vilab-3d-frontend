import { useTranslation } from 'react-i18next'

import type { LocalizedText } from '@/types/api'

export const useLocalizedText = () => {
  const { i18n } = useTranslation()
  return (text: LocalizedText | null | undefined) =>
    text ? (i18n.language === 'en' ? text.en : null) ?? text.vi : ''
}
