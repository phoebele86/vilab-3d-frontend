import { useTranslation } from 'react-i18next'

export const useNumberFormat = () => {
  const { i18n } = useTranslation()
  return (value: number, maximumFractionDigits = 2) =>
    new Intl.NumberFormat(i18n.language, { maximumFractionDigits }).format(value)
}
