import type { IEntity } from '@entities/shared/types/IEntity'
import type { IMediaSrc } from '@entities/shared/types/IMediaSrc'

import type { TLinkedAccountProvider } from './TLinkedAccountProvider'
import type { TUserRole } from './TUserRole'

interface ILinkedAccount {
  provider: TLinkedAccountProvider
  externalId: string
}

/** Full collection shape. HTTP responses use their own field allowlists. */
interface IUser extends IEntity {
  email: string | null
  username: string
  displayName: string
  avatar: IMediaSrc | null
  passwordHash: string | null
  accessCodeHash: string | null
  role: TUserRole
  linkedAccounts: ILinkedAccount[]

  recommendationTagWeights?: Record<string, number>
}

export type { IUser, ILinkedAccount }
