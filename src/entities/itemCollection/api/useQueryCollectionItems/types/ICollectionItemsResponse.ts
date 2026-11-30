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

interface ICollectionItemsPage {
  nextCursor: string | null

  metadata?: ICollectionItemsMetadata
}

interface IGroupedCollectionItemsPage extends ICollectionItemsPage {
  blocks: (ICollectionItemsGroupBlock | ICollectionItemsTextBlock)[]

  items?: never
}

interface IFlatCollectionItemsPage extends ICollectionItemsPage {
  blocks: []
  items: ICollectionItem[]
}

type TCollectionItemsResponse =
  IGroupedCollectionItemsPage | IFlatCollectionItemsPage

export type { TCollectionItemsResponse as ICollectionItemsResponse }
