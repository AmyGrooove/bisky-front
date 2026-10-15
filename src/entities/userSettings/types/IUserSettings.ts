import type { TLanguage } from '@entities/shared/types/TLanguage'
import type { IEntity } from '@entities/shared/types/IEntity'

interface IUserSettings extends IEntity {
  locale: TLanguage
  user: string
}

export type { IUserSettings }
