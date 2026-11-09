import type { IEntity } from '@entities/shared/types/IEntity'

import type { TRecommendationTrainingSource } from './TRecommendationTrainingSource'

interface IRecommendationModelAls {
  factors: number
  alpha: number
  regularization: number
  itemFactors: Uint8Array
}

interface IRecommendationModelItemCf {
  maxNeighbors: number
  shrink: number
  offsets: Uint8Array
  indices: Uint8Array
  weights: Uint8Array
}

interface IRecommendationModel extends IEntity {
  formatVersion: number
  itemIds: string[]
  itemCF: IRecommendationModelItemCf
  als: IRecommendationModelAls
  popularity: Uint8Array

  trainingSource?: TRecommendationTrainingSource
  trainingFingerprint?: string
}

export type {
  IRecommendationModel,
  IRecommendationModelAls,
  IRecommendationModelItemCf,
}
