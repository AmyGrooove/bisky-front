import type { ICollectionLanguageTextBody } from './ICollectionLanguageTextBody'

interface ICollectionGroupBlockBody {
  type: 'group'

  id?: string
  title?: ICollectionLanguageTextBody | null
  description?: ICollectionLanguageTextBody | null
}

interface ICollectionTextBlockBody {
  type: 'text'
  content: ICollectionLanguageTextBody

  id?: string
}

type TCollectionBlockBody = ICollectionGroupBlockBody | ICollectionTextBlockBody

export type { TCollectionBlockBody }
