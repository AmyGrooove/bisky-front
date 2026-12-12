import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { useGetWhoami } from '@entities/user/api/useGetWhoami'
import { useRequireAuthorization } from '@entities/userSession/hooks/useRequireAuthorization'
import { isNil } from '@shared/functions/checks/isNil'
import { ApiError } from '@shared/static/ApiError'

const useHeader = () => {
  const text = useEntitiesText()
  const { data, error, isFetching, isPending, refetch } = useGetWhoami()
  const { openAuthorization } = useRequireAuthorization()

  const isGuest = error instanceof ApiError && error.status === 401
  const user = isGuest ? undefined : data?.user
  const isAccountUnavailable = !isPending && isNil(user) && !isGuest

  const handleRetry = () => {
    void refetch()
  }

  return {
    handleRetry,
    handleSignIn: openAuthorization,
    isAccountUnavailable,
    isGuest,
    isFetching,
    isPending,
    text,
    user,
  }
}

export { useHeader }
