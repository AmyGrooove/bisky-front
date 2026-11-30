import type { IUserNormalized } from '@entities/user/types/IUserNormalized'
import type { IUserSessionNormalized } from '@entities/userSession/types/IUserSessionNormalized'
import type { IUserSettingsNormalized } from '@entities/userSettings/types/IUserSettingsNormalized'

interface IWhoamiUserResponse
  extends
    Pick<
      IUserNormalized,
      'userId' | 'username' | 'displayName' | 'avatarUrl' | 'role'
    >,
    Pick<IUserSettingsNormalized, 'language'> {}

interface IWhoamiResponse {
  user: IWhoamiUserResponse
  session: Pick<IUserSessionNormalized, 'sessionId' | 'country' | 'expiresAt'>
}

export type { IWhoamiResponse }
