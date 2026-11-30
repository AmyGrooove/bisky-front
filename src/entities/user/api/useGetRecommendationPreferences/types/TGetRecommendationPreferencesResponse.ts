import type { ITagNormalized } from '@entities/tag/types/ITagNormalized'

interface IRecommendationPreferenceResponse extends Pick<
  ITagNormalized,
  'tagId'
> {
  weight: number
}

type TGetRecommendationPreferencesResponse = IRecommendationPreferenceResponse[]

export type { TGetRecommendationPreferencesResponse }
