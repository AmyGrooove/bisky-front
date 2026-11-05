import type { IEntity } from '@entities/shared/types/IEntity'
import type { ILanguageText } from '@entities/shared/types/ILanguageText'

interface IItemRelationSide {
  item: string
  role: string
  roleNameOverride: ILanguageText
}

interface IItemRelation extends IEntity {
  first: IItemRelationSide
  second: IItemRelationSide
}

export type { IItemRelation, IItemRelationSide }
