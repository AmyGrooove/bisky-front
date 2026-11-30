import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'
import { isNil } from '@shared/functions/checks/isNil'

import type { IQueryUserLibraryItemsProps } from '../types/IQueryUserLibraryItemsProps'
import type { IUserLibraryItemsResponse } from '../types/IUserLibraryItemsResponse'

const queryUserLibraryItems = async (
  props: IQueryUserLibraryItemsProps,
  signal?: AbortSignal,
  acceptLanguage?: string,
) => {
  const { userId, body = {} } = props

  if (!isMongoObjectId(userId)) {
    throw new Error(getEntitiesText().apiErrors.invalidUserId)
  }

  const page = await fetchData<IUserLibraryItemsResponse>({
    acceptLanguage,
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
  const locale = useContext(TEXT_LOCALE_CONTEXT)
  const { userId, body = {} } = props

  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.userItem.library(userId, body, locale),
    queryFn: (context) => {
      const { signal } = context

      return queryUserLibraryItems({ userId, body }, signal, locale)
    },
    staleTime: 0,
  })
}

export { queryUserLibraryItems, useQueryUserLibraryItems }
