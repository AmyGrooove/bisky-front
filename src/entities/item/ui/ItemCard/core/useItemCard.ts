import { openAddInListModal } from '@entities/item/ui/AddInListModal'
import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import type { TBadgeSize } from '@shared/ui/Badge'
import type { TIconName } from '@shared/ui/Icon'
import { useState } from 'react'
import type { IItemCardProps } from '../types/IItemCardProps'

const useItemCard = (props: IItemCardProps) => {
  const {
    item,
    className,
    href,
    variant = 'big',
    series,
    relation,
    repeatCount,
    onEditLibraryEntry,
  } = props
  const { itemId, posterUrl, ratingAverage, title: itemTitle, viewer } = item
  const viewerStatus = viewer?.status

  const [statusUpdate, setStatusUpdate] = useState<{
    itemId: typeof itemId
    previousStatus: typeof viewerStatus
    status: NonNullable<typeof viewerStatus> | null
  }>()

  const titleOptions =
    typeof itemTitle === 'string'
      ? [itemTitle.trim()]
      : [itemTitle.ru?.trim(), itemTitle.en?.trim()]
  const title =
    titleOptions.find((value) => !isNil(value) && !isEmptyString(value)) ??
    DICTIONARY.item.card.untitled

  const isBig = variant === 'big'
  const badgeSize: TBadgeSize = isBig ? 'medium' : 'small'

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
    size: badgeSize,
    rating: ratingAverage?.toLocaleString('ru-RU', {
      maximumFractionDigits: 1,
    }),
    status: isNil(status) ? undefined : DICTIONARY.userItem.status[status],
    episodeProgress,
    relation,
    repeatCount,
  }

  const { addToLibrary, editLibraryEntry } = DICTIONARY.item.card
  const libraryIcon = isInLibrary ? 'check' : 'plus'
  const editIcon: TIconName = isBig ? libraryIcon : 'ellipsis'

  const handleEdit = () => {
    if (!isNil(onEditLibraryEntry)) {
      onEditLibraryEntry(itemId)
      return
    }

    openAddInListModal({
      itemId,
      onStatusChange: (status) => {
        setStatusUpdate({ itemId, previousStatus: viewerStatus, status })
      },
    })
  }

  const edit = {
    icon: editIcon,
    label: isInLibrary ? editLibraryEntry : addToLibrary,
    onClick: handleEdit,
  }

  return {
    className,
    href,
    variant,
    isBig,
    title,
    posterUrl,
    badges,
    edit,
  }
}

export { useItemCard }
