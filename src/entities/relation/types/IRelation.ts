import type { IEntity } from '@entities/shared/types/IEntity'
import type { ILanguageText } from '@entities/shared/types/ILanguageText'

import type { TRelationGroup } from './TRelationGroup'

interface IRelation extends IEntity {
  key: string
  group: TRelationGroup | null
  name: ILanguageText
  description: ILanguageText
}

export type { IRelation }
