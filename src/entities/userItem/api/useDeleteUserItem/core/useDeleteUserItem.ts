import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { invalidateUserItemQueries } from '@entities/userItem/functions/invalidateUserItemQueries'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

const deleteUserItem = async (itemId: string) => {
  if (!isMongoObjectId(itemId)) {
    throw new Error(getEntitiesText().apiErrors.invalidItemId)
  }

  return fetchData<void>({
    credentials: 'include',
    method: 'DELETE',
    path: `/item/${itemId}/user`,
  })
}

const useDeleteUserItem = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteUserItem,
    onSuccess: (_response, itemId) =>
      invalidateUserItemQueries(queryClient, itemId),
  })
}

export { deleteUserItem, useDeleteUserItem }
