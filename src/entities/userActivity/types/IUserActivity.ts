import type { IEntity } from '@entities/shared/types/IEntity'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'
import type { TUserItemStatus } from '@entities/userItem/types/TUserItemStatus'

import type { TUserActivityType } from './TUserActivityType'

interface IUserActivityPayloads {
  'library.itemAdded': {
    item: string
    status: TLibraryStatus
  }
  'library.statusChanged': {
    item: string
    status: TUserItemStatus
  }
  'library.ratingChanged': {
    item: string
    rating: number | null
  }
  'library.favoriteChanged': {
    item: string
    isFavorite: boolean
  }
  collectionFollow: {
    collection: string
    isFollowed: boolean
  }
  collectionRating: {
    collection: string
    rating: number | null
  }
  collectionFavorite: {
    collection: string
    isFavorite: boolean
  }
  collectionCreated: { collection: string }
  collectionUpdated: { collection: string }
}

interface IUserActivity<TType extends TUserActivityType> extends IEntity {
  user: string
  type: TType
  payload: IUserActivityPayloads[TType]
}

type TUserActivity = {
  [TType in TUserActivityType]: IUserActivity<TType>
}[TUserActivityType]

export type { IUserActivity, TUserActivity }
