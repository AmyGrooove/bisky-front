import type { IWhoamiResponse } from '@entities/user/api/useGetWhoami'

interface IProfileMenuProps {
  data: Pick<IWhoamiResponse['user'], 'avatarUrl' | 'displayName' | 'username'>
}

export type { IProfileMenuProps }
