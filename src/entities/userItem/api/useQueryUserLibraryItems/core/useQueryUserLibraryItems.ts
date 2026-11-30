import { useQuery } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'
import { isNil } from '@shared/functions/checks/isNil'

import type { IQueryUserLibraryItemsProps } from '../types/IQueryUserLibraryItemsProps'
import type { IUserLibraryItemsResponse } from '../types/IUserLibraryItemsResponse'

const queryUserLibraryItems = async (
  props: IQueryUserLibraryItemsProps,
  signal?: AbortSignal,
) => {
  const { userId, body = {} } = props

  if (!isMongoObjectId(userId)) {
    throw new Error(getEntitiesText().apiErrors.invalidUserId)
  }

  const page = await fetchData<IUserLibraryItemsResponse>({
    body,
    credentials: 'include',
    method: 'QUERY',
    path: `/users/${userId}/library/items`,
    signal,
  })

  if (isNil(page)) {
    throw new Error(getEntitiesText().apiErrors.emptyUserLibraryResponse)
  }

  return page
}

const useQueryUserLibraryItems = (props: IQueryUserLibraryItemsProps) => {
  const { userId, body = {} } = props

  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.userItem.library(userId, body),
    queryFn: (context) => {
      const { signal } = context

      return queryUserLibraryItems({ userId, body }, signal)
    },
    staleTime: 0,
  })
}

export { queryUserLibraryItems, useQueryUserLibraryItems }
