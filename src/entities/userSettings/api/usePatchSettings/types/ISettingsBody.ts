import type { IUserSettingsNormalized } from '@entities/userSettings/types/IUserSettingsNormalized'

interface ISettingsBody {
  language: IUserSettingsNormalized['language']
}

export type { ISettingsBody }
