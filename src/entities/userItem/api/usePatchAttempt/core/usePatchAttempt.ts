import { useMutation, useQueryClient } from '@tanstack/react-query'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { invalidateUserItemQueries } from '@entities/userItem/functions/invalidateUserItemQueries'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

import type { IPatchAttemptProps } from '../types/IPatchAttemptProps'

const patchAttempt = async (props: IPatchAttemptProps) => {
  const { itemId, attemptId, body } = props

  if (!isMongoObjectId(itemId)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.invalidItemId)
  }

  if (!isMongoObjectId(attemptId)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.invalidAttemptId)
  }

  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: `/item/${itemId}/user/attempts/${attemptId}`,
  })
}

const usePatchAttempt = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchAttempt,
    onSuccess: (_response, variables) => {
      const { itemId } = variables

      return invalidateUserItemQueries(queryClient, itemId)
    },
  })
}

export { patchAttempt, usePatchAttempt }
