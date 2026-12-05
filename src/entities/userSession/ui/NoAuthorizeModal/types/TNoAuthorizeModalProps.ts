import type { openAuthModal } from '@entities/userSession/ui/AuthModal'

type TNoAuthorizeModalProps = Pick<
  NonNullable<Parameters<typeof openAuthModal>[0]>,
  'onSuccess'
>

export type { TNoAuthorizeModalProps }
