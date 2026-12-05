import { openAddInListModal } from '@entities/item/ui/AddInListModal'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import type { TBadgeSize } from '@shared/ui/Badge'
import type { TIconName } from '@shared/ui/Icon'
import { useContext, useState } from 'react'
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

  const locale = useContext(TEXT_LOCALE_CONTEXT)
  const [statusUpdate, setStatusUpdate] = useState<{
    itemId: typeof itemId
    previousStatus: typeof viewerStatus
    status: NonNullable<typeof viewerStatus> | null
  }>()

  const title = isEmptyString(itemTitle) ? undefined : itemTitle.trim()

  const isBig = variant === 'big'
  const badgeSize: TBadgeSize = isBig ? 'medium' : 'small'

  const { releasedEpisodeCount, episodeCount } = series ?? {}
  const unknownEpisodeCount = '?'
  const episodeProgress =
    isNil(releasedEpisodeCount) && isNil(episodeCount)
      ? undefined
      : `${releasedEpisodeCount ?? unknownEpisodeCount}/${episodeCount ?? unknownEpisodeCount}`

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
    rating: ratingAverage?.toLocaleString(locale, {
      maximumFractionDigits: 1,
    }),
    status,
    episodeProgress,
    relation,
    repeatCount,
  }

  const libraryIcon = isInLibrary ? 'check' : 'plus'
  const editIcon: TIconName = isBig ? libraryIcon : 'ellipsis'

  const handleEdit = () => {
    if (!isNil(onEditLibraryEntry)) {
      onEditLibraryEntry(itemId)
      return
    }

    openAddInListModal({
      data: { itemId },
      onStatusChange: (status) => {
        setStatusUpdate({ itemId, previousStatus: viewerStatus, status })
      },
    })
  }

  const edit = {
    icon: editIcon,
    isInLibrary,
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
