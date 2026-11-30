import { useQuery } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'
import { isNil } from '@shared/functions/checks/isNil'

import type { ICollectionItemsResponse } from '../types/ICollectionItemsResponse'
import type { IQueryCollectionItemsProps } from '../types/IQueryCollectionItemsProps'

const queryCollectionItems = async (
  props: IQueryCollectionItemsProps,
  signal?: AbortSignal,
) => {
  const { collectionId, body = {} } = props

  if (!isMongoObjectId(collectionId)) {
    throw new Error(getEntitiesText().apiErrors.invalidCollectionId)
  }

  const page = await fetchData<ICollectionItemsResponse>({
    body,
    credentials: 'include',
    method: 'QUERY',
    path: `/collections/${collectionId}/items`,
    signal,
  })

  if (isNil(page)) {
    throw new Error(getEntitiesText().apiErrors.emptyCollectionItemsResponse)
  }

  return page
}

const useQueryCollectionItems = (props: IQueryCollectionItemsProps) => {
  const { collectionId, body = {} } = props

  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.collection.items(collectionId, body),
    queryFn: (context) => {
      const { signal } = context

      return queryCollectionItems({ collectionId, body }, signal)
    },
    staleTime: 0,
  })
}

export { queryCollectionItems, useQueryCollectionItems }
