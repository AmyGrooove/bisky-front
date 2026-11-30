import type { ICollectionLanguageTextBody } from '@entities/collection/types/ICollectionLanguageTextBody'
import type { ICollectionNormalized } from '@entities/collection/types/ICollectionNormalized'
import type { TCollectionBlockBody } from '@entities/collection/types/TCollectionBlockBody'
import type { IItemCollectionNormalized } from '@entities/itemCollection/types/IItemCollectionNormalized'

interface ICreateCollectionItemBody extends Pick<
  IItemCollectionNormalized,
  'itemId' | 'groupId' | 'position'
> {
  note?: IItemCollectionNormalized['note']
}

interface ICreateCollectionBody {
  title: ICollectionLanguageTextBody

  description?: ICollectionLanguageTextBody
  type?: ICollectionNormalized['type']
  blocks?: TCollectionBlockBody[]
  items?: ICreateCollectionItemBody[]
}

export type { ICreateCollectionBody }
