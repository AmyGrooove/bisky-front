import type { IAuthorBadgeProps } from '../types/IAuthorBadgeProps'

const useAuthorBadge = (props: IAuthorBadgeProps) => {
  const { data, className, isCurrentUser = false, variant = 'big' } = props

  const href = `/users/${data?.userId}`

  return {
    data,
    className,
    isCurrentUser,
    variant,
    href,
  }
}

export { useAuthorBadge }
