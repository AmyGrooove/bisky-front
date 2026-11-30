import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

interface IAvatarResponse {
  avatarUrl: NonNullable<IUserNormalized['avatarUrl']>
}

export type { IAvatarResponse }
