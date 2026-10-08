import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'

const patchRefreshSession = () => {
  return fetchData<void>({
    credentials: 'include',
    method: 'PATCH',
    path: '/auth/session/refresh',
  })
}

const usePatchRefreshSession = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchRefreshSession,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.sessions }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.account.whoami }),
      ])
    },
  })
}

export { patchRefreshSession, usePatchRefreshSession }
