import type { IEntity } from '@entities/shared/types/IEntity'

interface IUserCollection extends IEntity {
  user: string
  collectionId: string
  isFavorite: boolean
  isFollowed: boolean
  rating: number | null
  isHidden: boolean
}

export type { IUserCollection }
