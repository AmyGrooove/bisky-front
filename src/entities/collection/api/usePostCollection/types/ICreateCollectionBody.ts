import type { ICollectionLanguageTextBody } from '@entities/collection/types/ICollectionLanguageTextBody'
import type { TCollectionBlockBody } from '@entities/collection/types/TCollectionBlockBody'
import type { TCollectionType } from '@entities/collection/types/TCollectionType'

interface ICreateCollectionItemBody {
  itemId: string
  groupId: string
  position: number

  note?: string | null
}

interface ICreateCollectionBody {
  title: ICollectionLanguageTextBody

  description?: ICollectionLanguageTextBody
  type?: TCollectionType
  blocks?: TCollectionBlockBody[]
  items?: ICreateCollectionItemBody[]
}

export type { ICreateCollectionBody }
