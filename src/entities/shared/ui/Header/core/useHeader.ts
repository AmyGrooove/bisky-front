import { useGetWhoami } from '@entities/user/api/useGetWhoami'
import { openNoAuthorizeModal } from '@entities/userSession/ui/NoAuthorizeModal'
import { ApiError } from '@shared/static/ApiError'

const useHeader = () => {
  const { data, error, isFetching, isPending, refetch } = useGetWhoami()

  const isGuest = error instanceof ApiError && error.status === 401
  const isAccountUnavailable = error !== null && !isGuest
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
    user,
  }
}

export { useHeader }
