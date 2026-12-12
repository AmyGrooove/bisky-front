import { useRef } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { useDeleteUserItem } from '@entities/userItem/api/useDeleteUserItem'
import { usePatchUserItem } from '@entities/userItem/api/usePatchUserItem'
import { usePostAttempt } from '@entities/userItem/api/usePostAttempt'
import type { STATUS_ICONS } from '@entities/userItem/static/STATUS_ICONS'
import { useRequireAuthorization } from '@entities/userSession/hooks/useRequireAuthorization'
import { isNil } from '@shared/functions/checks/isNil'
import { ApiError } from '@shared/static/ApiError'
import { closeDialog } from '@shared/ui/Dialog'
import { showPromiseToast } from '@shared/ui/Toast'

import { LIBRARY_STATUSES } from '../static/LIBRARY_STATUSES'
import type { IAddInListModalProps } from '../types/IAddInListModalProps'

const useAddInListModal = (props: IAddInListModalProps) => {
  const { itemId, currentStatus, onStatusChange } = props

  const text = useEntitiesText()
  const { getAuthorizationErrorToast } = useRequireAuthorization()

  const { mutateAsync: patchEntry } = usePatchUserItem()
  const { mutateAsync: removeEntry } = useDeleteUserItem()
  const { mutateAsync: createAttempt } = usePostAttempt()

  const isActionSubmitted = useRef(false)

  const isInLibrary = !isNil(currentStatus)
  const statusToHide =
    LIBRARY_STATUSES.find((status) => status === currentStatus) ??
    (isInLibrary ? 'planned' : undefined)

  const actions: (keyof typeof STATUS_ICONS)[] = LIBRARY_STATUSES.filter(
    (status) => status !== statusToHide,
  ).map((status) =>
    currentStatus === 'completed' && status === 'inProgress'
      ? 'rewatched'
      : status,
  )

  if (isInLibrary) {
    actions.push('remove')
  }

  const handleAction = async (action: keyof typeof STATUS_ICONS) => {
    if (isActionSubmitted.current) {
      return
    }

    isActionSubmitted.current = true
    closeDialog()

    const status =
      action === 'remove' ? null : action === 'rewatched' ? 'completed' : action
    const isRemoval = isNil(status)

    const request = isRemoval
      ? removeEntry(itemId)
      : action === 'rewatched'
        ? createAttempt({ itemId, body: { isCompleted: true } })
        : patchEntry({ itemId, body: { status } })

    try {
      await showPromiseToast({
        promise: request,
        loading: { title: text.userItem.addInListModal.saving },
        success: {
          title: isRemoval
            ? text.userItem.addInListModal.removed
            : action === 'rewatched'
              ? text.userItem.addInListModal.attemptAdded
              : text.userItem.addInListModal.saved,
        },
        error: (error) =>
          getAuthorizationErrorToast(error) ?? {
            title:
              error instanceof ApiError && error.status === 409
                ? text.userItem.addInListModal.statusUnavailable
                : text.userItem.addInListModal.saveError,
          },
      })
    } catch {
      return
    }

    onStatusChange?.(status)
  }

  return { actions, handleAction, text }
}

export { useAddInListModal }
