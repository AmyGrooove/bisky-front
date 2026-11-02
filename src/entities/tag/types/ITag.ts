import type { IEntity } from '@entities/shared/types/IEntity'
import type { ILanguageText } from '@entities/shared/types/ILanguageText'

import type { TTagGroup } from './TTagGroup'

interface ITagEmbedding {
  vector: number[]
  updatedAt: string
}

interface ITag extends IEntity {
  key: string
  group: TTagGroup | null
  name: ILanguageText
  description: ILanguageText
  aliases: string[]
  parents: string[]
  embedding: ITagEmbedding | null
}

export type { ITag, ITagEmbedding }
