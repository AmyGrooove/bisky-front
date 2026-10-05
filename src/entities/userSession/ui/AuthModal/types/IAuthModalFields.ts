import type { IConfirmPasswordResetBody } from '@entities/user/api/usePatchPasswordReset'
import type { IUser } from '@entities/user/types/IUser'
import type { ILoginCodeBody } from '@entities/userSession/api/usePostLoginCode'
import type { ILoginPasswordBody } from '@entities/userSession/api/usePostLoginPassword'

interface IAuthModalFields
  extends
    Pick<IUser, 'username'>,
    Pick<ILoginPasswordBody, 'password'>,
    Pick<ILoginCodeBody, 'accessCode'>,
    Pick<IConfirmPasswordResetBody, 'email' | 'code' | 'newPassword'> {}

export type { IAuthModalFields }
