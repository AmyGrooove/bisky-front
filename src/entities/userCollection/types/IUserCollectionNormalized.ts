import type { IUserCollection } from './IUserCollection'

interface IUserCollectionNormalized extends Pick<
  IUserCollection,
  'collectionId' | 'isFavorite' | 'isFollowed' | 'rating' | 'isHidden'
> {
  userCollectionId: string
  userId: string
}

export type { IUserCollectionNormalized }
