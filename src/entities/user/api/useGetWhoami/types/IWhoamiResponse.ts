import type { TCountry } from '@entities/userSession/api/useGetSessions'

interface IWhoamiUserResponse {
  userId: string
  username: string
  displayName: string
  avatarUrl: string | null
  role: 'user' | 'admin'
  language: 'ru' | 'en'
}

interface IWhoamiSessionResponse {
  sessionId: string
  country: TCountry
  expiresAt: string
}

interface IWhoamiResponse {
  user: IWhoamiUserResponse
  session: IWhoamiSessionResponse
}

export type { IWhoamiResponse }
