import type { IUserProfileResponse } from '@entities/user/api/useGetUserProfile'

interface IAuthorBadgeProps {
  data: Pick<
    IUserProfileResponse,
    'displayName' | 'avatarUrl' | 'userId'
  > | null

  className?: string
  isCurrentUser?: boolean
  variant?: 'small' | 'medium' | 'big'
}

export type { IAuthorBadgeProps }
