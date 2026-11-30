import type { IItemNormalized } from '@entities/item/types/IItemNormalized'
import type { IItemStatsNormalized } from '@entities/itemStats/types/IItemStatsNormalized'
import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'
import type { Route } from 'next'

interface IItemCardData
  extends
    Pick<IItemNormalized, 'itemId' | 'posterUrl' | 'title'>,
    Partial<Pick<IItemStatsNormalized, 'ratingAverage'>> {
  viewer?: { status: IUserItemNormalized['status'] | null } | null
  series?: Pick<
    NonNullable<IItemNormalized['details']['series']>,
    'releasedEpisodeCount' | 'episodeCount'
  > | null
  relation?: string
  repeatCount?: number
}

interface IItemCardProps {
  data: IItemCardData

  className?: string
  href?: Route
  variant?: 'big' | 'small'
  onEditLibraryEntry?: (itemId: IItemCardData['itemId']) => void
}

export type { IItemCardProps }
