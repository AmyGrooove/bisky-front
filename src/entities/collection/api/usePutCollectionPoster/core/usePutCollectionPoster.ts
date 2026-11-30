import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

import type { IPutCollectionPosterProps } from '../types/IPutCollectionPosterProps'

const putCollectionPoster = async (props: IPutCollectionPosterProps) => {
  const { collectionId, file } = props

  if (!isMongoObjectId(collectionId)) {
    throw new Error(getEntitiesText().apiErrors.invalidCollectionId)
  }

  const body = new FormData()
  body.set('file', file)

  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PUT',
    path: `/collections/${collectionId}/poster`,
  })
}

const usePutCollectionPoster = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: putCollectionPoster,
    gcTime: 0,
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

export { putCollectionPoster, usePutCollectionPoster }
