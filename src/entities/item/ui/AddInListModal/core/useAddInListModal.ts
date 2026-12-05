import { useEffect, useRef, useState } from 'react'

import { useGetItem } from '@entities/item/api/useGetItem'
import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { useDeleteUserItem } from '@entities/userItem/api/useDeleteUserItem'
import { usePatchUserItem } from '@entities/userItem/api/usePatchUserItem'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'
import { isNil } from '@shared/functions/checks/isNil'
import { ApiError } from '@shared/static/ApiError'
import { closeDialog } from '@shared/ui/Dialog'
import { showPromiseToast } from '@shared/ui/Toast'

import { LIBRARY_STATUSES } from '../static/LIBRARY_STATUSES'
import type { IAddInListModalProps } from '../types/IAddInListModalProps'

const useAddInListModal = (props: IAddInListModalProps) => {
  const { data, excludedStatuses, onAuthorize, onStatusChange } = props
  const { itemId } = data

  const { data: item, error, isPending, refetch } = useGetItem(itemId)
  const patchEntry = usePatchUserItem()
  const removeEntry = useDeleteUserItem()
  const [isRetrying, setIsRetrying] = useState(false)
  const retryFocusRef = useRef<HTMLElement>(null)
  const shouldRestoreRetryFocusRef = useRef(false)

  const text = useEntitiesText()

  const isUnauthorized = error instanceof ApiError && error.status === 401
  const isAuthRequired =
    isUnauthorized || (!isNil(item) && item.viewer === undefined)
  const isLoading = isPending && !isRetrying
  const isLoadError =
    isRetrying || (!isNil(error) && !isUnauthorized && isNil(item))

  const isSaving = patchEntry.isPending || removeEntry.isPending

  const currentStatus = item?.viewer?.status
  const currentStatusLabel = isNil(currentStatus)
    ? undefined
    : text.userItem.status[currentStatus]
  const statusOptions = LIBRARY_STATUSES.filter(
    (status) =>
      status !== currentStatus && excludedStatuses?.includes(status) !== true,
  ).map((status) => ({ status, label: text.userItem.status[status] }))

  const handleRetry = () => {
    shouldRestoreRetryFocusRef.current =
      document.activeElement === retryFocusRef.current
    setIsRetrying(true)

    void refetch().finally(() => {
      setIsRetrying(false)
    })
  }

  const saveStatus = async (status: TLibraryStatus | null) => {
    const isRemoval = status === null
    const promise = isRemoval
      ? removeEntry.mutateAsync(itemId)
      : patchEntry.mutateAsync({ itemId, body: { status } })

    try {
      await showPromiseToast({
        promise,
        loading: { title: text.item.addInListModal.saving },
        success: {
          title: isRemoval
            ? text.item.addInListModal.removed
            : text.item.addInListModal.saved,
        },
        error: (failure) => {
          if (failure instanceof ApiError && failure.status === 401) {
            return {
              title: text.item.addInListModal.authorizationRequired,
              action: {
                label: text.item.addInListModal.authorize,
                onClick: onAuthorize,
              },
            }
          }

          return {
            title:
              failure instanceof ApiError && failure.status === 409
                ? text.item.addInListModal.statusUnavailable
                : text.item.addInListModal.saveError,
          }
        },
      })
    } catch {
      return
    }

    onStatusChange?.(status)
  }

  const handleChangeStatus = (status: TLibraryStatus | null) => {
    if (isSaving) {
      return
    }

    closeDialog()
    void saveStatus(status)
  }

  useEffect(() => {
    if (isRetrying || isLoading || !shouldRestoreRetryFocusRef.current) {
      return
    }

    shouldRestoreRetryFocusRef.current = false

    if (document.activeElement === document.body) {
      retryFocusRef.current?.focus()
    }
  }, [isLoading, isRetrying])

  return {
    isLoading,
    isAuthRequired,
    isLoadError,
    isRetrying,
    retryFocusRef,
    currentStatusLabel,
    statusOptions,
    handleAuthorize: onAuthorize,
    handleChangeStatus,
    handleRetry,
  }
}

export { useAddInListModal }
