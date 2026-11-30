import type { ITagNormalized } from '@entities/tag/types/ITagNormalized'

interface IRecommendationPreference extends Pick<ITagNormalized, 'tagId'> {
  weight: number
}

type TRecommendationPreferencesBody = readonly IRecommendationPreference[]
type TPatchRecommendationPreferencesResponse = IRecommendationPreference[]

export type {
  TRecommendationPreferencesBody,
  TPatchRecommendationPreferencesResponse,
}
