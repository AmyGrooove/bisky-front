import type { IRecommendationModel } from './IRecommendationModel'

interface IRecommendationModelNormalized extends Pick<
  IRecommendationModel,
  | 'formatVersion'
  | 'itemIds'
  | 'itemCF'
  | 'als'
  | 'popularity'
  | 'trainingSource'
  | 'trainingFingerprint'
  | 'createdAt'
  | 'updatedAt'
> {
  recommendationModelId: string
}

export type { IRecommendationModelNormalized }
