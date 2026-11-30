import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

interface IDisplayNameBody {
  displayName: IUserNormalized['displayName']
}

export type { IDisplayNameBody }
