import type { TUserItemStatus } from '@entities/userItem/types/TUserItemStatus'

interface IUserItemBody {
  status?: TUserItemStatus
  isFavorite?: boolean
  rating?: number | null
  note?: string | null
}

export type { IUserItemBody }
