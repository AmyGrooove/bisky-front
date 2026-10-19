import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import { useGetWhoami } from '@entities/user/api/useGetWhoami'
import { openNoAuthorizeModal } from '@entities/userSession/ui/NoAuthorizeModal'
import { ApiError } from '@shared/static/ApiError'

const useHeader = () => {
  const { data, error, isFetching, isPending, refetch } = useGetWhoami()

  const isGuest = error instanceof ApiError && error.status === 401
  const isAccountUnavailable = error !== null && !isGuest
  const user = isGuest ? undefined : data?.user

  const { accountUnavailable, retry } = DICTIONARY.header
  const { signIn } = DICTIONARY.authModal.actions

  const handleRetry = () => {
    void refetch()
  }

  const handleSignIn = () => {
    openNoAuthorizeModal()
  }

  return {
    accountUnavailable,
    handleRetry,
    handleSignIn,
    isAccountUnavailable,
    isFetching,
    isPending,
    retry,
    signIn,
    user,
  }
}

export { useHeader }
