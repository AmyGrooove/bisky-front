import type { ICollectionLanguageTextBody } from '@entities/collection/types/ICollectionLanguageTextBody'
import type { ICollectionNormalized } from '@entities/collection/types/ICollectionNormalized'
import type { TCollectionBlockBody } from '@entities/collection/types/TCollectionBlockBody'
import type { IItemCollectionNormalized } from '@entities/itemCollection/types/IItemCollectionNormalized'

interface ICollectionMediaBody {
  src: string
  type: 'poster' | 'screenshot' | 'trailer'

  language?: string | null
}

type TAddCollectionBlockBody = TCollectionBlockBody & {
  id: string

  beforeBlockId?: string | null
}

interface IUpdateCollectionBlockBody {
  id: string

  title?: ICollectionLanguageTextBody | null
  description?: ICollectionLanguageTextBody | null
  content?: ICollectionLanguageTextBody
}

interface IMoveCollectionBlockBody {
  id: string
  beforeBlockId: string | null
}

interface ICollectionBlockChangesBody {
  add?: TAddCollectionBlockBody[]
  update?: IUpdateCollectionBlockBody[]
  move?: IMoveCollectionBlockBody[]
  remove?: string[]
}

interface IAddCollectionItemBody extends Pick<
  IItemCollectionNormalized,
  'itemId' | 'groupId'
> {
  note?: IItemCollectionNormalized['note']
  beforeItemId?: string | null
}

interface IMoveCollectionItemBody extends Pick<
  IItemCollectionNormalized,
  'itemId' | 'groupId'
> {
  beforeItemId: string | null
}

interface ICollectionItemChangesBody {
  add?: IAddCollectionItemBody[]
  update?: Pick<IItemCollectionNormalized, 'itemId' | 'note'>[]
  move?: IMoveCollectionItemBody[]
  remove?: string[]
}

interface IUpdateCollectionBody extends Pick<ICollectionNormalized, 'version'> {
  title?: ICollectionLanguageTextBody
  description?: ICollectionLanguageTextBody
  type?: ICollectionNormalized['type']
  media?: ICollectionMediaBody[]
  blocks?: ICollectionBlockChangesBody
  items?: ICollectionItemChangesBody
}

export type { IUpdateCollectionBody }
