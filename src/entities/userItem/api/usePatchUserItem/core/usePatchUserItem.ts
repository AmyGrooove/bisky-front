import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { invalidateUserItemQueries } from '@entities/userItem/functions/invalidateUserItemQueries'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

import type { IPatchUserItemProps } from '../types/IPatchUserItemProps'

const patchUserItem = async (props: IPatchUserItemProps) => {
  const { itemId, body } = props

  if (!isMongoObjectId(itemId)) {
    throw new Error(getEntitiesText().apiErrors.invalidItemId)
  }

  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: `/item/${itemId}/user`,
  })
}

const usePatchUserItem = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchUserItem,
    onSuccess: (_response, variables) => {
      const { itemId } = variables

      return invalidateUserItemQueries(queryClient, itemId)
    },
  })
}

export { patchUserItem, usePatchUserItem }
