import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

interface IRegisterResponse extends Pick<IUserNormalized, 'username'> {
  accessCode: string
}

export type { IRegisterResponse }
