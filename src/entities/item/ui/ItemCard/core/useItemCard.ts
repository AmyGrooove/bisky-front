import { useContext, useState } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { useOpenAddInListModal } from '@entities/userItem/ui/AddInListModal'
import type { TUserItemStatus } from '@entities/userItem/types/TUserItemStatus'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import type { TBadgeSize } from '@shared/ui/Badge'
import type { TIconName } from '@shared/ui/Icon'

import type { IItemCardProps } from '../types/IItemCardProps'

const useItemCard = (props: IItemCardProps) => {
  const { data, className, href, variant = 'big', onEditLibraryEntry } = props
  const { itemId, series } = data
  const viewerStatus = data.viewer?.status ?? null

  const text = useEntitiesText()
  const locale = useContext(TEXT_LOCALE_CONTEXT)
  const openAddInListModal = useOpenAddInListModal()
  const [statusUpdate, setStatusUpdate] = useState<{
    itemId: string
    previousStatus: TUserItemStatus | null
    status: TUserItemStatus | null
  }>()

  const title = isEmptyString(data.title)
    ? text.item.card.untitled
    : data.title.trim()
  const badgeSize: TBadgeSize = variant === 'big' ? 'medium' : 'small'
  const rating = data.ratingAverage?.toLocaleString(locale, {
    maximumFractionDigits: 1,
  })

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

  const editIcon: TIconName =
    variant === 'small' ? 'ellipsis' : isInLibrary ? 'check' : 'plus'

  const handleEdit = () => {
    if (!isNil(onEditLibraryEntry)) {
      onEditLibraryEntry(itemId)
      return
    }

    openAddInListModal({
      itemId,
      currentStatus: status,
      onStatusChange: (status) => {
        setStatusUpdate({ itemId, previousStatus: viewerStatus, status })
      },
    })
  }

  return {
    className,
    data,
    href,
    variant,
    title,
    badgeSize,
    rating,
    status,
    episodeProgress,
    editIcon,
    handleEdit,
    text,
  }
}

export { useItemCard }
