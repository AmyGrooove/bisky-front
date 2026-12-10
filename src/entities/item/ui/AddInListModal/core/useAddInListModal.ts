import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { useGetItem } from '@entities/item/api/useGetItem'
import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { useDeleteUserItem } from '@entities/userItem/api/useDeleteUserItem'
import { usePatchUserItem } from '@entities/userItem/api/usePatchUserItem'
import { usePostAttempt } from '@entities/userItem/api/usePostAttempt'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'
import { isNil } from '@shared/functions/checks/isNil'
import { ApiError } from '@shared/static/ApiError'
import { closeDialog, getIsDialogOpen } from '@shared/ui/Dialog'
import { showPromiseToast } from '@shared/ui/Toast'

import { LIBRARY_STATUSES } from '../static/LIBRARY_STATUSES'
import { STATUS_ICONS } from '../static/STATUS_ICONS'
import type { IAddInListModalProps } from '../types/IAddInListModalProps'

const useAddInListModal = (props: IAddInListModalProps) => {
  const { data, excludedStatuses, onAuthorize, onStatusChange } = props
  const { itemId } = data

  const text = useEntitiesText()
  const { data: item, error, isPending, refetch } = useGetItem(itemId)
  const patchEntry = usePatchUserItem()
  const removeEntry = useDeleteUserItem()
  const createAttempt = usePostAttempt()
  const [isRetrying, setIsRetrying] = useState(false)
  const retryFocusRef = useRef<HTMLElement>(null)
  const shouldRestoreRetryFocusRef = useRef(false)

  const isUnauthorized = error instanceof ApiError && error.status === 401
  const isAuthRequired =
    isUnauthorized || (!isNil(item) && item.viewer === undefined)
  const isLoading = isPending && !isRetrying
  const isLoadError =
    isRetrying || (!isNil(error) && !isUnauthorized && isNil(item))

  const currentStatus = item?.viewer?.status
  const isInLibrary = !isNil(currentStatus)
  const latestAttempt = item?.viewer?.attempts.at(-1)
  const isSaving =
    patchEntry.isPending || removeEntry.isPending || createAttempt.isPending
  const statusOptions = LIBRARY_STATUSES.filter(
    (status) =>
      (status === 'planned' && isInLibrary) ||
      excludedStatuses?.includes(status) !== true,
  ).map((status) => {
    const isRemoval = status === 'planned' && isInLibrary
    const isRewatch = status === 'inProgress' && currentStatus === 'completed'
    const isCurrent = !isRemoval && status === currentStatus

    return {
      status,
      appearance: isRemoval ? 'remove' : status,
      label: isRemoval
        ? text.item.addInListModal.remove
        : isRewatch
          ? text.item.addInListModal.rewatch
          : text.item.addInListModal.actions[status],
      icon: isRemoval
        ? 'eyeOff'
        : isRewatch
          ? 'rotateCcw'
          : STATUS_ICONS[status],
      isCurrent,
      nextStatus: isRemoval ? null : status,
    } as const
  })

  const setRetryFocusTarget = useCallback((element: HTMLElement | null) => {
    retryFocusRef.current = element
  }, [])

  const handleRetry = () => {
    shouldRestoreRetryFocusRef.current =
      document.activeElement === retryFocusRef.current
    setIsRetrying(true)

    void refetch().finally(() => {
      setIsRetrying(false)
    })
  }

  const updateLibrary = async (status: TLibraryStatus | null) => {
    if (status === null) {
      return await removeEntry.mutateAsync(itemId)
    }

    if (
      status === 'inProgress' &&
      currentStatus === 'completed' &&
      latestAttempt?.isCompleted !== false
    ) {
      await createAttempt.mutateAsync({ itemId, body: {} })
    }

    return await patchEntry.mutateAsync({ itemId, body: { status } })
  }

  const saveStatus = async (status: TLibraryStatus | null) => {
    const isRemoval = status === null

    try {
      await showPromiseToast({
        promise: updateLibrary(status),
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

  useLayoutEffect(() => {
    if (isAuthRequired && getIsDialogOpen()) {
      onAuthorize()
    }
  }, [isAuthRequired, onAuthorize])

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
    setRetryFocusTarget,
    statusOptions,
    handleChangeStatus,
    handleRetry,
    text,
  }
}

export { useAddInListModal }
