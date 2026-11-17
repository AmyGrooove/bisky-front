import type { TItemType } from '@entities/item/types/TItemType'

interface ICollectionItemsSorting {
  sort?: 'collection' | 'title' | 'releaseDate' | 'rating'
  direction?: 'asc' | 'desc'
  language?: 'ru' | 'en'
}

interface ICollectionItemsBody {
  types?: TItemType[]
  cursor?: string
  sorting?: ICollectionItemsSorting
  mode?: 'grouped' | 'flat'
  isItemStatusFilteringEnabled?: boolean
  isMetadataIncluded?: boolean
}

export type { ICollectionItemsBody }
