import type { ICollectionLanguageTextBody } from '@entities/collection/types/ICollectionLanguageTextBody'
import type { TCollectionBlockBody } from '@entities/collection/types/TCollectionBlockBody'
import type { TCollectionType } from '@entities/collection/types/TCollectionType'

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

interface IAddCollectionItemBody {
  itemId: string
  groupId: string

  note?: string | null
  beforeItemId?: string | null
}

interface IUpdateCollectionItemBody {
  itemId: string
  note: string | null
}

interface IMoveCollectionItemBody {
  itemId: string
  groupId: string
  beforeItemId: string | null
}

interface ICollectionItemChangesBody {
  add?: IAddCollectionItemBody[]
  update?: IUpdateCollectionItemBody[]
  move?: IMoveCollectionItemBody[]
  remove?: string[]
}

interface IUpdateCollectionBody {
  version: number

  title?: ICollectionLanguageTextBody
  description?: ICollectionLanguageTextBody
  type?: TCollectionType
  media?: ICollectionMediaBody[]
  blocks?: ICollectionBlockChangesBody
  items?: ICollectionItemChangesBody
}

export type { IUpdateCollectionBody }
