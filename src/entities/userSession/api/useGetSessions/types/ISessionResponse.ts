type TCountry =
  | 'unknown'
  | 'ru'
  | 'ua'
  | 'by'
  | 'kz'
  | 'uz'
  | 'ge'
  | 'am'
  | 'az'
  | 'md'
  | 'us'
  | 'ca'
  | 'gb'
  | 'de'
  | 'fr'
  | 'es'
  | 'it'
  | 'nl'
  | 'pl'
  | 'cz'
  | 'fi'
  | 'se'
  | 'tr'
  | 'il'
  | 'ae'
  | 'cn'
  | 'jp'
  | 'kr'
  | 'in'
  | 'br'
  | 'au'

interface ISessionResponse {
  sessionId: string
  userAgent: string | null
  country: TCountry
  createdAt: string
  expiresAt: string
  lastRefreshedAt: string | null
  isCurrent: boolean
}

export type { ISessionResponse, TCountry }
