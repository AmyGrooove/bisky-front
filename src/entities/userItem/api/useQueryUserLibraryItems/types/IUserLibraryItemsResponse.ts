import type { TItemType } from '@entities/item/types/TItemType'
import type { TAttemptUnit } from '@entities/userItem/types/TAttemptUnit'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'
import type { TUserItemStatus } from '@entities/userItem/types/TUserItemStatus'

interface IUserLibraryItemProgress {
  value: number
  unit: TAttemptUnit
}

interface IUserLibraryItemOwner {
  status: TLibraryStatus
  isFavorite: boolean
  rating: number | null
  userItemId: string
  progress: IUserLibraryItemProgress | null
}

interface IUserLibraryItemViewer {
  status: TUserItemStatus
  rating: number | null
}

interface IUserLibraryItemDetails {
  movie: { duration: number } | null
  series: { episodeCount: number } | null
  game: {
    mainStoryDuration: number | null
    fullCompletionDuration: number | null
  } | null
}

interface IUserLibraryItem {
  itemId: string
  type: TItemType
  title: string
  posterUrl: string | null
  owner: IUserLibraryItemOwner
  details: IUserLibraryItemDetails
  viewer: IUserLibraryItemViewer | null
}

interface IUserLibraryItemsResponse {
  items: IUserLibraryItem[]
  nextCursor: string | null
}

export type { IUserLibraryItemsResponse }
