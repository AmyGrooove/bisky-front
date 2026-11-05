import type { IEntity } from '@entities/shared/types/IEntity'

interface IRatingDistribution {
  one: number
  two: number
  three: number
  four: number
  five: number
  six: number
  seven: number
  eight: number
  nine: number
  ten: number
}

interface IUserItemStatusCounts {
  planned: number
  inProgress: number
  onHold: number
  completed: number
  dropped: number
}

interface IItemStats extends IEntity {
  item: string
  completedAttemptsCount: number
  ratingsCount: number
  ratingAverage: number | null
  ratingDistribution: IRatingDistribution
  statusCounts: IUserItemStatusCounts
  favoritesCount: number
}

export type { IItemStats, IRatingDistribution, IUserItemStatusCounts }
