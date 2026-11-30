import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { resetSessionQueries } from '@entities/userSession/functions/resetSessionQueries'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

const deleteSession = async (sessionId: string) => {
  if (!isMongoObjectId(sessionId)) {
    throw new Error(getEntitiesText().apiErrors.invalidSessionId)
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
