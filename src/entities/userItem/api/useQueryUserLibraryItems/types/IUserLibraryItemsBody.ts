import type { TItemType } from '@entities/item/types/TItemType'
import type { IValueFilter } from '@entities/shared/types/IValueFilter'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'
import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'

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
  isFavorite?: IUserItemNormalized['isFavorite']
  sorting?: IUserLibraryItemsSorting
}

export type { IUserLibraryItemsBody }
