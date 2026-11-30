import type { IUserSession } from './IUserSession'

interface IUserSessionNormalized extends Pick<
  IUserSession,
  'userAgent' | 'country' | 'createdAt' | 'expiresAt' | 'lastRefreshedAt'
> {
  sessionId: string
}

export type { IUserSessionNormalized }
