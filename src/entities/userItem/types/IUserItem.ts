import type { IEntity } from '@entities/shared/types/IEntity'

import type { TAttemptUnit } from './TAttemptUnit'
import type { TUserItemStatus } from './TUserItemStatus'

interface IItemAttempt {
  id: string
  progress: number | null
  unit: TAttemptUnit
  startedAt: string | null
  completedAt: string | null
  isCompleted: boolean
}

interface IUserItem extends IEntity {
  user: string
  item: string
  status: TUserItemStatus
  expiresAt: string | null
  rating: number | null
  isFavorite: boolean
  attempts: IItemAttempt[]
  note: string | null
}

export type { IUserItem, IItemAttempt }
