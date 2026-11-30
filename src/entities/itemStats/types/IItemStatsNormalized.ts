import type { IItemStats } from './IItemStats'

interface IItemStatsNormalized extends Pick<
  IItemStats,
  | 'completedAttemptsCount'
  | 'ratingsCount'
  | 'ratingAverage'
  | 'ratingDistribution'
  | 'statusCounts'
  | 'favoritesCount'
> {
  itemStatsId: string
  itemId: string
}

export type { IItemStatsNormalized }
