import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { getJson } from '@/lib/api'

// The Vite proxy answers 500 when the backend is down, so only a health check can tell
// "server unreachable" apart from "server running but failing". Null while still checking.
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
