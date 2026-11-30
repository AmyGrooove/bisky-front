import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isArray } from '@shared/functions/checks/isArray'

import type {
  TRecommendationPreferencesBody,
  TPatchRecommendationPreferencesResponse,
} from '../types/TRecommendationPreferencesBody'

const patchRecommendationPreferences = async (
  body: TRecommendationPreferencesBody,
) => {
  const preferences = await fetchData<TPatchRecommendationPreferencesResponse>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: '/item/recommendations/preferences',
  })

  if (!isArray(preferences)) {
    throw new Error(
      getEntitiesText().apiErrors.invalidRecommendationPreferencesResponse,
    )
  }

  return preferences
}

const usePatchRecommendationPreferences = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchRecommendationPreferences,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.recommendation.preferences,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.recommendation.itemsPrefix,
        }),
      ]),
  })
}

export { patchRecommendationPreferences, usePatchRecommendationPreferences }
