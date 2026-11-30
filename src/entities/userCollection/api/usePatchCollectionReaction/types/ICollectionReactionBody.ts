import type { IUserCollectionNormalized } from '@entities/userCollection/types/IUserCollectionNormalized'

type TCollectionReactionBody = Partial<
  Pick<
    IUserCollectionNormalized,
    'isFavorite' | 'isFollowed' | 'rating' | 'isHidden'
  >
>

export type { TCollectionReactionBody as ICollectionReactionBody }
