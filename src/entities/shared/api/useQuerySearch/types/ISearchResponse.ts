import type { ICollectionNormalized } from '@entities/collection/types/ICollectionNormalized'
import type { IItemNormalized } from '@entities/item/types/IItemNormalized'
import type { IItemStatsNormalized } from '@entities/itemStats/types/IItemStatsNormalized'
import type { IUserNormalized } from '@entities/user/types/IUserNormalized'
import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'

interface ISearchItem
  extends
    Pick<IItemNormalized, 'itemId' | 'type' | 'title' | 'posterUrl'>,
    Pick<IItemStatsNormalized, 'ratingAverage'> {
  viewer: Pick<IUserItemNormalized, 'status' | 'rating'> | null
}

interface ISearchCollection extends Pick<
  ICollectionNormalized,
  | 'collectionId'
  | 'type'
  | 'title'
  | 'posterUrl'
  | 'author'
  | 'isSiteCollection'
> {
  summary: Pick<
    ICollectionNormalized['summary'],
    'itemCount' | 'ratingAverage' | 'ratingsCount'
  >
}

interface ISearchResponse {
  items: ISearchItem[]
  collections: ISearchCollection[]
  users: Pick<
    IUserNormalized,
    'userId' | 'username' | 'displayName' | 'avatarUrl'
  >[]
  nextCursor: string | null
}

export type { ISearchResponse }
