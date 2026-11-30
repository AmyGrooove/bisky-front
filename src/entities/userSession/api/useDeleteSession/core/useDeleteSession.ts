import { useMutation, useQueryClient } from '@tanstack/react-query'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { resetSessionQueries } from '@entities/userSession/functions/resetSessionQueries'
import { fetchData } from '@shared/functions/api/fetchData'

import { SESSION_ID_PATTERN } from '../static/SESSION_ID_PATTERN'

const deleteSession = async (sessionId: string) => {
  if (!SESSION_ID_PATTERN.test(sessionId)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.invalidSessionId)
  }

  return fetchData<void>({
    credentials: 'include',
    method: 'DELETE',
    path: `/auth/session/${sessionId}`,
  })
}

const useDeleteSession = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteSession,
    onSuccess: () => resetSessionQueries(queryClient),
  })
}

export { deleteSession, useDeleteSession }
