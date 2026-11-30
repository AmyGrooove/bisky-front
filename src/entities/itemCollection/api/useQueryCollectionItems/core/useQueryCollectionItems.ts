import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'
import { isNil } from '@shared/functions/checks/isNil'

import type { ICollectionItemsResponse } from '../types/ICollectionItemsResponse'
import type { IQueryCollectionItemsProps } from '../types/IQueryCollectionItemsProps'

const queryCollectionItems = async (
  props: IQueryCollectionItemsProps,
  signal?: AbortSignal,
  acceptLanguage?: string,
) => {
  const { collectionId, body = {} } = props

  if (!isMongoObjectId(collectionId)) {
    throw new Error(getEntitiesText().apiErrors.invalidCollectionId)
  }

  const page = await fetchData<ICollectionItemsResponse>({
    acceptLanguage,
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
  const locale = useContext(TEXT_LOCALE_CONTEXT)
  const { collectionId, body = {} } = props

  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.collection.items(collectionId, body, locale),
    queryFn: (context) => {
      const { signal } = context

      return queryCollectionItems({ collectionId, body }, signal, locale)
    },
    staleTime: 0,
  })
}

export { queryCollectionItems, useQueryCollectionItems }
