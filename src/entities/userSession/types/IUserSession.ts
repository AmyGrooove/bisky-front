import type { TCountry } from '@entities/shared/types/TCountry'
import type { IEntity } from '@entities/shared/types/IEntity'

/** Full collection shape. HTTP responses use their own field allowlists. */
interface IUserSession extends IEntity {
  user: string
  refreshTokenHash: string
  userAgent: string | null
  country: TCountry
  expiresAt: string
  lastRefreshedAt: string | null
}

export type { IUserSession }
