import { useQuery } from '@tanstack/react-query'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'
import { isNil } from '@shared/functions/checks/isNil'

import type { IItemResponse } from '../types/IItemResponse'

const getItem = async (itemId: string, signal?: AbortSignal) => {
  if (!isMongoObjectId(itemId)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.invalidItemId)
  }

  const item = await fetchData<IItemResponse>({
    credentials: 'include',
    path: `/item/${itemId}`,
    signal,
  })

  if (isNil(item)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.emptyItemResponse)
  }

  return item
}

const useGetItem = (itemId: string) => {
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.item.detail(itemId),
    queryFn: (context) => {
      const { signal } = context
      return getItem(itemId, signal)
    },
    staleTime: 0,
  })
}

export { getItem, useGetItem }
