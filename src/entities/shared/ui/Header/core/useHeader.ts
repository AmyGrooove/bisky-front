import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { useGetWhoami } from '@entities/user/api/useGetWhoami'
import { openNoAuthorizeModal } from '@entities/userSession/ui/NoAuthorizeModal'
import { isNil } from '@shared/functions/checks/isNil'
import { ApiError } from '@shared/static/ApiError'

const useHeader = () => {
  const text = useEntitiesText()
  const { data, error, isFetching, isPending, refetch } = useGetWhoami()

  const isGuest = error instanceof ApiError && error.status === 401
  const isAccountUnavailable = !isNil(error) && !isGuest
  const user = isGuest ? undefined : data?.user

  const handleRetry = () => {
    void refetch()
  }

  const handleSignIn = () => {
    openNoAuthorizeModal()
  }

  return {
    handleRetry,
    handleSignIn,
    isAccountUnavailable,
    isFetching,
    isPending,
    text,
    user,
  }
}

export { useHeader }
