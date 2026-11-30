import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

const deleteCollectionReaction = async (collectionId: string) => {
  if (!isMongoObjectId(collectionId)) {
    throw new Error(getEntitiesText().apiErrors.invalidCollectionId)
  }

  return fetchData<void>({
    credentials: 'include',
    method: 'DELETE',
    path: `/collections/${collectionId}/user`,
  })
}

const useDeleteCollectionReaction = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteCollectionReaction,
    onSuccess: (_response, collectionId) =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.collection.detail(collectionId),
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.user.activityPrefix,
        }),
      ]),
  })
}

export { deleteCollectionReaction, useDeleteCollectionReaction }
