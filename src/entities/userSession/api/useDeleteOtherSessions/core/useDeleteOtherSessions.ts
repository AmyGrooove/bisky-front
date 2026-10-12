import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'

const deleteOtherSessions = () => {
  return fetchData<void>({
    credentials: 'include',
    method: 'DELETE',
    path: '/auth/session/others',
  })
}

const useDeleteOtherSessions = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteOtherSessions,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.sessions }),
  })
}

export { deleteOtherSessions, useDeleteOtherSessions }
