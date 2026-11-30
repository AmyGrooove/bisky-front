import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

type TUserProfileResponse = Pick<
  IUserNormalized,
  | 'userId'
  | 'username'
  | 'displayName'
  | 'avatarUrl'
  | 'createdAt'
  | 'lastOnlineAt'
  | 'role'
  | 'summary'
>

export type { TUserProfileResponse as IUserProfileResponse }
