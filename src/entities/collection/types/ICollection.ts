import type { IEntity } from '@entities/shared/types/IEntity'
import type { ILanguageText } from '@entities/shared/types/ILanguageText'
import type { IMediaSrc } from '@entities/shared/types/IMediaSrc'

import type { TCollectionBlockType } from './TCollectionBlockType'
import type { TCollectionType } from './TCollectionType'

interface ICollectionBlock {
  id: string
  type: TCollectionBlockType
  title: ILanguageText | null
  description: ILanguageText | null
  content: ILanguageText | null
}

interface ICollection extends IEntity {
  version: number
  title: ILanguageText
  media: IMediaSrc[]
  description: ILanguageText
  author: string | null
  type: TCollectionType
  tag: string | null
  blocks: ICollectionBlock[]
  deletedAt: string | null
}

export type { ICollection, ICollectionBlock }
