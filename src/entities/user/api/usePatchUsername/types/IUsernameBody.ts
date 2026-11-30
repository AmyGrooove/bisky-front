import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

interface IUsernameBody {
  username: IUserNormalized['username']
}

export type { IUsernameBody }
