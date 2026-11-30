import type { ICollectionNormalized } from '@entities/collection/types/ICollectionNormalized'
import type { IItemNormalized } from '@entities/item/types/IItemNormalized'
import type { IUserActivityNormalized } from '@entities/userActivity/types/IUserActivityNormalized'
import type { TUserActivityType } from '@entities/userActivity/types/TUserActivityType'
import type { IUserCollectionNormalized } from '@entities/userCollection/types/IUserCollectionNormalized'
import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'

interface IUserActivityItemCard<TData> extends Pick<
  IItemNormalized,
  'itemId' | 'posterUrl'
> {
  title: IItemNormalized['title'] | null
  data: TData
}

interface IUserActivityCollectionCard<TData> extends Pick<
  ICollectionNormalized,
  'collectionId' | 'posterUrl'
> {
  title: ICollectionNormalized['title'] | null
  data: TData
}

interface IUserActivityItemEvent<TType, TData> extends Pick<
  IUserActivityNormalized<TUserActivityType>,
  'createdAt'
> {
  type: TType
  item: IUserActivityItemCard<TData>
}

interface IUserActivityCollectionEvent<TType, TData> extends Pick<
  IUserActivityNormalized<TUserActivityType>,
  'createdAt'
> {
  type: TType
  collection: IUserActivityCollectionCard<TData>
}

type TUserActivityEvent =
  | IUserActivityItemEvent<'itemStatus', Pick<IUserItemNormalized, 'status'>>
  | IUserActivityItemEvent<'itemRating', Pick<IUserItemNormalized, 'rating'>>
  | IUserActivityItemEvent<
      'itemFavorite',
      Pick<IUserItemNormalized, 'isFavorite'>
    >
  | IUserActivityCollectionEvent<
      'collectionFollow',
      Pick<IUserCollectionNormalized, 'isFollowed'>
    >
  | IUserActivityCollectionEvent<
      'collectionRating',
      Pick<IUserCollectionNormalized, 'rating'>
    >
  | IUserActivityCollectionEvent<
      'collectionFavorite',
      Pick<IUserCollectionNormalized, 'isFavorite'>
    >
  | IUserActivityCollectionEvent<
      'collectionCreated' | 'collectionUpdated',
      Record<string, never>
    >

interface IUserActivityResponse {
  items: TUserActivityEvent[]
  nextCursor: string | null
}

export type { IUserActivityResponse, TUserActivityEvent }
