import type { IUserSettings } from './IUserSettings'

interface IUserSettingsNormalized {
  userSettingsId: string
  userId: string
  language: IUserSettings['locale']
}

export type { IUserSettingsNormalized }
