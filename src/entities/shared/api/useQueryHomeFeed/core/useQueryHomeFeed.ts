import { useQuery } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isNil } from '@shared/functions/checks/isNil'

import type { IHomeFeedBody } from '../types/IHomeFeedBody'
import type { IHomeFeedResponse } from '../types/IHomeFeedResponse'

const queryHomeFeed = async (
  body: IHomeFeedBody = {},
  signal?: AbortSignal,
) => {
  const response = await fetchData<IHomeFeedResponse>({
    body,
    credentials: 'include',
    method: 'QUERY',
    path: '/home/feed',
    signal,
  })

  if (isNil(response)) {
    throw new Error(getEntitiesText().apiErrors.emptyHomeFeedResponse)
  }

  return response
}

const useQueryHomeFeed = (body: IHomeFeedBody = {}) => {
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.homeFeed.feed(body),
    queryFn: (context) => {
      const { signal } = context

      return queryHomeFeed(body, signal)
    },
    staleTime: 0,
  })
}

export { queryHomeFeed, useQueryHomeFeed }
