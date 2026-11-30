import { useMutation, useQueryClient } from '@tanstack/react-query'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { invalidateUserItemQueries } from '@entities/userItem/functions/invalidateUserItemQueries'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

import type { IPostAttemptProps } from '../types/IPostAttemptProps'

const postAttempt = async (props: IPostAttemptProps) => {
  const { itemId, body } = props

  if (!isMongoObjectId(itemId)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.invalidItemId)
  }

  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'POST',
    path: `/item/${itemId}/user/attempts`,
  })
}

const usePostAttempt = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: postAttempt,
    onSuccess: (_response, variables) => {
      const { itemId } = variables

      return invalidateUserItemQueries(queryClient, itemId)
    },
  })
}

export { postAttempt, usePostAttempt }
