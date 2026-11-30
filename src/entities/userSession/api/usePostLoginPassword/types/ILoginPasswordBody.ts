import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

interface ILoginPasswordBody extends Pick<IUserNormalized, 'username'> {
  password: string
}

export type { ILoginPasswordBody }
