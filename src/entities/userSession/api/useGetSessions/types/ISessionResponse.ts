import type { TCountry } from '@entities/shared/types/TCountry'
import type { IUserSessionNormalized } from '@entities/userSession/types/IUserSessionNormalized'

interface ISessionResponse extends Pick<
  IUserSessionNormalized,
  | 'sessionId'
  | 'userAgent'
  | 'country'
  | 'createdAt'
  | 'expiresAt'
  | 'lastRefreshedAt'
> {
  isCurrent: boolean
}

export type { ISessionResponse, TCountry }
