import { useQuery } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isArray } from '@shared/functions/checks/isArray'

import type { TGetRecommendationPreferencesResponse } from '../types/TGetRecommendationPreferencesResponse'

const getRecommendationPreferences = async (signal?: AbortSignal) => {
  const preferences = await fetchData<TGetRecommendationPreferencesResponse>({
    credentials: 'include',
    path: '/item/recommendations/preferences',
    signal,
  })

  if (!isArray(preferences)) {
    throw new Error(
      getEntitiesText().apiErrors.invalidRecommendationPreferencesResponse,
    )
  }

  return preferences
}

const useGetRecommendationPreferences = () => {
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.recommendation.preferences,
    queryFn: (context) => {
      const { signal } = context
      return getRecommendationPreferences(signal)
    },
    staleTime: 0,
  })
}

export { getRecommendationPreferences, useGetRecommendationPreferences }
