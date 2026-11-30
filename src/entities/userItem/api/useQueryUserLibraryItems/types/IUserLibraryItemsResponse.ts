import type {
  IItemDetailsNormalized,
  IItemNormalized,
} from '@entities/item/types/IItemNormalized'
import type {
  IItemAttemptNormalized,
  IUserItemNormalized,
} from '@entities/userItem/types/IUserItemNormalized'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'

interface IUserLibraryItemProgress extends Pick<
  IItemAttemptNormalized,
  'unit'
> {
  value: NonNullable<IItemAttemptNormalized['progress']>
}

interface IUserLibraryItemOwner extends Pick<
  IUserItemNormalized,
  'isFavorite' | 'rating' | 'userItemId'
> {
  status: TLibraryStatus
  progress: IUserLibraryItemProgress | null
}

interface IUserLibraryItemDetails extends Pick<IItemDetailsNormalized, 'game'> {
  movie: {
    duration: NonNullable<
      NonNullable<IItemDetailsNormalized['movie']>['duration']
    >
  } | null
  series: {
    episodeCount: NonNullable<
      NonNullable<IItemDetailsNormalized['series']>['episodeCount']
    >
  } | null
}

interface IUserLibraryItem extends Pick<
  IItemNormalized,
  'itemId' | 'type' | 'title' | 'posterUrl'
> {
  owner: IUserLibraryItemOwner
  details: IUserLibraryItemDetails
  viewer: Pick<IUserItemNormalized, 'status' | 'rating'> | null
}

interface IUserLibraryItemsResponse {
  items: IUserLibraryItem[]
  nextCursor: string | null
}

export type { IUserLibraryItemsResponse }
