import type { TCollectionType } from '@entities/collection/types/TCollectionType'
import type { TItemType } from '@entities/item/types/TItemType'
import type { IValueFilter } from '@entities/shared/types/IValueFilter'
import type { ITagNormalized } from '@entities/tag/types/ITagNormalized'

interface ISearchItemFilters {
  types?: IValueFilter<TItemType>
  tags?: IValueFilter<ITagNormalized['tagId']>
  rating?: {
    min?: number
    max?: number
  }
}

interface ISearchCollectionFilters {
  collectionTypes?: IValueFilter<TCollectionType>
  source?: 'site' | 'user'
}

interface ISearchSorting {
  sort?:
    | 'relevance'
    | 'title'
    | 'releaseDate'
    | 'latestReleaseDate'
    | 'rating'
    | 'updatedAt'
    | 'displayName'
  direction?: 'asc' | 'desc'
  language?: 'ru' | 'en'
}

interface ISearchBody {
  search?: string
  cursor?: string
  entities?: IValueFilter<'items' | 'collections' | 'users'>
  items?: ISearchItemFilters
  collections?: ISearchCollectionFilters
  sorting?: ISearchSorting
}

export type { ISearchBody }
