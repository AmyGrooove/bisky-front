import type {
  ICollectionGroupBlockNormalized,
  ICollectionTextBlockNormalized,
} from '@entities/collection/types/ICollectionNormalized'
import type { IItemNormalized } from '@entities/item/types/IItemNormalized'
import type { IItemCollectionNormalized } from '@entities/itemCollection/types/IItemCollectionNormalized'
import type { IItemStatsNormalized } from '@entities/itemStats/types/IItemStatsNormalized'
import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'

interface ICollectionItem
  extends
    Pick<IItemNormalized, 'itemId' | 'type' | 'title' | 'posterUrl'>,
    Pick<IItemCollectionNormalized, 'note'>,
    Pick<IItemStatsNormalized, 'ratingAverage'> {
  viewer: Pick<IUserItemNormalized, 'status' | 'rating'> | null
}

interface ICollectionItemsGroupBlock extends Pick<
  ICollectionGroupBlockNormalized,
  'type' | 'blockId' | 'title' | 'description'
> {
  items: ICollectionItem[]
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
  blocks: (
    | ICollectionItemsGroupBlock
    | Pick<ICollectionTextBlockNormalized, 'type' | 'content'>
  )[]

  items?: never
}

interface IFlatCollectionItemsPage extends ICollectionItemsPage {
  blocks: []
  items: ICollectionItem[]
}

type TCollectionItemsResponse =
  IGroupedCollectionItemsPage | IFlatCollectionItemsPage

export type { TCollectionItemsResponse as ICollectionItemsResponse }
