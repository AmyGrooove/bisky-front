import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

interface IProfileMenuProps {
  data: Pick<IUserNormalized, 'avatarUrl' | 'displayName' | 'username'>
}

export type { IProfileMenuProps }
