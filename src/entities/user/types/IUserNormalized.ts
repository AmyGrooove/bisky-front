import type { IItemStats } from '@entities/itemStats/types/IItemStats'

import type { TUserRole } from './TUserRole'

interface IUserNormalized {
  userId: string
  displayName: string
  avatarUrl: string | null
  username: string
  role: TUserRole
  createdAt: string
  lastOnlineAt: string | null
  summary: Pick<IItemStats, 'favoritesCount' | 'statusCounts'>
}

export type { IUserNormalized }
