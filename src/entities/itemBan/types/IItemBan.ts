import type { TCountry } from '@entities/shared/types/TCountry'
import type { IEntity } from '@entities/shared/types/IEntity'

interface IItemBan extends IEntity {
  item: string
  countries: TCountry[]
  reason: string | null
}

export type { IItemBan }
