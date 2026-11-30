import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import { isNil } from '@shared/functions/checks/isNil'

import type { IRecommendationsBody } from '../types/IRecommendationsBody'
import type { IRecommendationsResponse } from '../types/IRecommendationsResponse'

const queryRecommendations = async (
  body: IRecommendationsBody = {},
  signal?: AbortSignal,
  acceptLanguage?: string,
) => {
  const response = await fetchData<IRecommendationsResponse>({
    acceptLanguage,
    body,
    credentials: 'include',
    method: 'QUERY',
    path: '/item/recommendations',
    signal,
  })

  if (isNil(response)) {
    throw new Error(getEntitiesText().apiErrors.emptyRecommendationsResponse)
  }

  return response
}

const useQueryRecommendations = (body: IRecommendationsBody = {}) => {
  const locale = useContext(TEXT_LOCALE_CONTEXT)
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.recommendation.items(body, locale),
    queryFn: (context) => {
      const { signal } = context

      return queryRecommendations(body, signal, locale)
    },
    staleTime: 0,
  })
}

export { queryRecommendations, useQueryRecommendations }
