import type { IItemNormalized } from '@entities/item/types/IItemNormalized'
import type { IItemRelationEntryNormalized } from '@entities/itemRelation/types/IItemRelationNormalized'
import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'

interface IItemResponse extends Pick<
  IItemNormalized,
  | 'type'
  | 'title'
  | 'media'
  | 'description'
  | 'aliases'
  | 'tags'
  | 'summary'
  | 'releaseDate'
  | 'ageRestriction'
  | 'details'
> {
  relations: IItemRelationEntryNormalized[]

  viewer?: Pick<
    IUserItemNormalized,
    'userItemId' | 'status' | 'rating' | 'isFavorite' | 'note' | 'attempts'
  > | null
}

export type { IItemResponse }
