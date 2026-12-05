import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { getJson } from '@/lib/api'

export const useServerErrorMessage = (hasError: boolean) => {
  const { t } = useTranslation()
  const { isSuccess, isError } = useQuery({
    queryKey: ['health'],
    queryFn: () => getJson<{ status: string }>('/health'),
    enabled: hasError,
    retry: false,
    staleTime: 0,
  })

  if (!hasError) return null
  if (isSuccess) return t('common.serverError')
  if (isError) return t('common.serverUnavailable')
  return null
}
