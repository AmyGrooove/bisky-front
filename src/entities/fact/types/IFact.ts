import type { IEntity } from '@entities/shared/types/IEntity'
import type { ILanguageText } from '@entities/shared/types/ILanguageText'

interface IFact extends IEntity {
  text: ILanguageText
  author: string | null
}

export type { IFact }
