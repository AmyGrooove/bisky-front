import type { TItemType } from '@entities/item/types/TItemType'
import type { IValueFilter } from '@entities/shared/types/IValueFilter'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'

interface IUserLibraryItemsSorting {
  sort?: 'updatedAt' | 'title' | 'rating'
  direction?: 'asc' | 'desc'
  language?: 'ru' | 'en'
}

interface IUserLibraryItemsBody {
  statuses?: IValueFilter<TLibraryStatus | 'outside'>
  search?: string
  cursor?: string
  types?: IValueFilter<TItemType>
  isFavorite?: boolean
  sorting?: IUserLibraryItemsSorting
}

export type { IUserLibraryItemsBody }
