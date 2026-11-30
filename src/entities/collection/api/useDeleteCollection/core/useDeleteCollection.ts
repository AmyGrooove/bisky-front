import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

const deleteCollection = async (collectionId: string) => {
  if (!isMongoObjectId(collectionId)) {
    throw new Error(getEntitiesText().apiErrors.invalidCollectionId)
  }

  return fetchData<void>({
    credentials: 'include',
    method: 'DELETE',
    path: `/collections/${collectionId}`,
  })
}

const useDeleteCollection = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteCollection,
    onSuccess: (_response, collectionId) => {
      queryClient.removeQueries({
        queryKey: QUERY_KEYS.collection.detail(collectionId),
      })
      queryClient.removeQueries({
        queryKey: QUERY_KEYS.collection.items(collectionId),
      })
    },
  })
}

export { deleteCollection, useDeleteCollection }
