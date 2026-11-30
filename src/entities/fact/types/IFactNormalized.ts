import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

interface IFactNormalized {
  factId: string
  text: string
  author: Pick<
    IUserNormalized,
    'avatarUrl' | 'displayName' | 'userId' | 'username'
  > | null
}

export type { IFactNormalized }
