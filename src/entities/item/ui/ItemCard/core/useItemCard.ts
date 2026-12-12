import { useContext, useState } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { useOpenAddInListModal } from '@entities/userItem/ui/AddInListModal'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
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
  const openAddInListModal = useOpenAddInListModal()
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

    openAddInListModal({
      itemId,
      currentStatus: status ?? null,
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
