import { QueryClientContext } from '@tanstack/react-query'
import { useContext } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { getWhoami } from '@entities/user/api/useGetWhoami'
import { openNoAuthorizeModal } from '@entities/userSession/ui/NoAuthorizeModal'
import { isNil } from '@shared/functions/checks/isNil'
import { ApiError } from '@shared/static/ApiError'
import { showToast } from '@shared/ui/Toast'

const useRequireAuthorization = () => {
  const queryClient = useContext(QueryClientContext)
  const text = useEntitiesText()

  const isUnauthorized = (error: unknown) =>
    error instanceof ApiError && error.status === 401

  const openAuthorization = () => {
    openNoAuthorizeModal()
  }

  const getAuthorizationErrorToast = (error: unknown) => {
    if (!isUnauthorized(error)) {
      return
    }

    return {
      title: text.noAuthorizeModal.messages.authorizationRequired,
      action: {
        label: text.noAuthorizeModal.title,
        onClick: openAuthorization,
      },
    }
  }

  const requireAuthorization = async (onAuthorized: () => void) => {
    if (isNil(queryClient)) {
      showToast({ title: text.header.accountUnavailable, type: 'error' })

      return
    }

    try {
      await queryClient.fetchQuery({
        queryKey: QUERY_KEYS.account.whoami,
        queryFn: ({ signal }) => getWhoami(signal),
        retry: false,
        staleTime: 0,
      })
    } catch (error) {
      if (isUnauthorized(error)) {
        openAuthorization()
      } else {
        showToast({ title: text.header.accountUnavailable, type: 'error' })
      }

      return
    }

    onAuthorized()
  }

  return { requireAuthorization, openAuthorization, getAuthorizationErrorToast }
}

export { useRequireAuthorization }
