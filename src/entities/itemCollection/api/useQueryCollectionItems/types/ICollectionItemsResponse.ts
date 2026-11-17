import type { TItemType } from '@entities/item/types/TItemType'
import type { TUserItemStatus } from '@entities/userItem/types/TUserItemStatus'

interface ICollectionItemViewer {
  status: TUserItemStatus
  rating: number | null
}

interface ICollectionItem {
  itemId: string
  type: TItemType
  title: string
  posterUrl: string | null
  note: string | null
  ratingAverage: number | null
  viewer: ICollectionItemViewer | null
}

interface ICollectionItemsGroupBlock {
  type: 'group'
  blockId: string
  title: string | null
  description: string | null
  items: ICollectionItem[]
}

interface ICollectionItemsTextBlock {
  type: 'text'
  content: string
}

interface ICollectionItemsMetadata {
  label: string
  description: string | null
}

interface ICollectionItemsResponse {
  nextCursor: string | null
  blocks: (ICollectionItemsGroupBlock | ICollectionItemsTextBlock)[]

  items?: ICollectionItem[]
  metadata?: ICollectionItemsMetadata
}

export type { ICollectionItemsResponse }
