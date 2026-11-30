import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

interface IAuthorBadgeProps {
  data: Pick<IUserNormalized, 'displayName' | 'avatarUrl' | 'userId'> | null

  className?: string
  isCurrentUser?: boolean
  variant?: 'small' | 'medium' | 'big'
}

export type { IAuthorBadgeProps }
