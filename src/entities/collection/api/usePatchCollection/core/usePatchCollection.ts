import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

import type { IPatchCollectionProps } from '../types/IPatchCollectionProps'

const patchCollection = async (props: IPatchCollectionProps) => {
  const { collectionId, body } = props

  if (!isMongoObjectId(collectionId)) {
    throw new Error(getEntitiesText().apiErrors.invalidCollectionId)
  }

  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: `/collections/${collectionId}`,
  })
}

const usePatchCollection = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchCollection,
    onSuccess: async (_response, variables) => {
      const { collectionId } = variables

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.collection.detail(collectionId),
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.collection.items(collectionId),
        }),
      ])
    },
  })
}

export { patchCollection, usePatchCollection }
