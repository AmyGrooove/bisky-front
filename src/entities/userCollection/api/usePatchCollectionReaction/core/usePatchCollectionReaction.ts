import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'

import type { IPatchCollectionReactionProps } from '../types/IPatchCollectionReactionProps'

const patchCollectionReaction = async (
  props: IPatchCollectionReactionProps,
) => {
  const { collectionId, body } = props

  if (!isMongoObjectId(collectionId)) {
    throw new Error(getEntitiesText().apiErrors.invalidCollectionId)
  }

  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: `/collections/${collectionId}/user`,
  })
}

const usePatchCollectionReaction = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchCollectionReaction,
    onSuccess: (_response, variables) => {
      const { collectionId } = variables

      return Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.collection.detail(collectionId),
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.user.activityPrefix,
        }),
      ])
    },
  })
}

export { patchCollectionReaction, usePatchCollectionReaction }
