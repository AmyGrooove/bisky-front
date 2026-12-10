import { QueryClientContext } from '@tanstack/react-query'
import { useContext, useState } from 'react'

import { openAddInListModal } from '@entities/item/ui/AddInListModal'
import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import { ApiError } from '@shared/static/ApiError'
import type { TIconName } from '@shared/ui/Icon'

import type { IItemCardProps } from '../types/IItemCardProps'

const useItemCard = (props: IItemCardProps) => {
  const { data, className, href, variant = 'big', onEditLibraryEntry } = props
  const {
    itemId,
    posterUrl,
    ratingAverage,
    title: itemTitle,
    viewer,
    series,
    relation,
    repeatCount,
  } = data

  const viewerStatus = viewer?.status

  const text = useEntitiesText()
  const locale = useContext(TEXT_LOCALE_CONTEXT)
  const queryClient = useContext(QueryClientContext)
  const [statusUpdate, setStatusUpdate] = useState<{
    itemId: typeof itemId
    previousStatus: typeof viewerStatus
    status: NonNullable<typeof viewerStatus> | null
  }>()

  const title = isEmptyString(itemTitle)
    ? text.item.card.untitled
    : itemTitle.trim()

  const { releasedEpisodeCount, episodeCount } = series ?? {}
  const episodeProgress =
    isNil(releasedEpisodeCount) && isNil(episodeCount)
      ? undefined
      : `${releasedEpisodeCount ?? '?'}/${episodeCount ?? '?'}`

  const isCurrentUpdate =
    statusUpdate?.itemId === itemId &&
    statusUpdate.previousStatus === viewerStatus

  if (!isNil(statusUpdate) && !isCurrentUpdate) {
    setStatusUpdate(undefined)
  }

  const status = isCurrentUpdate ? statusUpdate.status : viewerStatus
  const isInLibrary =
    !isNil(status) && status !== 'skipped' && status !== 'blocked'

  const badges = {
    rating: ratingAverage?.toLocaleString(locale, {
      maximumFractionDigits: 1,
    }),
    status,
    episodeProgress,
    relation,
    repeatCount,
  }

  const editIcon: TIconName =
    variant === 'small' ? 'ellipsis' : isInLibrary ? 'check' : 'plus'

  const handleEdit = () => {
    if (!isNil(onEditLibraryEntry)) {
      onEditLibraryEntry(itemId)
      return
    }

    const accountError = queryClient?.getQueryState(
      QUERY_KEYS.account.whoami,
    )?.error
    const isGuest =
      accountError instanceof ApiError && accountError.status === 401

    openAddInListModal({
      data: { itemId },
      isGuest,
      onStatusChange: (status) => {
        setStatusUpdate({ itemId, previousStatus: viewerStatus, status })
      },
    })
  }

  const edit = {
    icon: editIcon,
    onClick: handleEdit,
  }

  return {
    className,
    href,
    variant,
    title,
    posterUrl,
    badges,
    edit,
    text,
  }
}

export { useItemCard }
