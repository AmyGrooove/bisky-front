import { useMutation, useQueryClient } from '@tanstack/react-query'

import { DICTIONARY } from '@entities/shared/static/DICTIONARY'
import { resetSessionQueries } from '@entities/userSession/functions/resetSessionQueries'
import { fetchData } from '@shared/functions/api/fetchData'

import { SESSION_ID_PATTERN } from '../static/SESSION_ID_PATTERN'

const deleteSession = async (sessionId: string) => {
  if (!SESSION_ID_PATTERN.test(sessionId)) {
    throw new Error(DICTIONARY.apiErrors.invalidSessionId)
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
