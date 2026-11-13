import type { ILanguageText } from '@entities/shared/types/ILanguageText'
import type { IItemResponse } from '@entities/item/api/useGetItem'
import type { IRecommendationsResponse } from '@entities/item/api/useQueryRecommendations'
import type { Route } from 'next'

type TItemPreview = IRecommendationsResponse['items'][number]

interface IItemCardData
  extends
    Pick<TItemPreview, 'itemId' | 'posterUrl'>,
    Partial<Pick<TItemPreview, 'ratingAverage'>> {
  title: TItemPreview['title'] | ILanguageText

  viewer?:
    | Pick<NonNullable<IItemResponse['viewer']>, 'status'>
    | Pick<TItemPreview['viewer'], 'status'>
    | null
}

interface IItemCardProps {
  item: IItemCardData

  className?: string
  href?: Route
  variant?: 'big' | 'small'
  series?: Pick<
    NonNullable<IItemResponse['details']['series']>,
    'releasedEpisodeCount' | 'episodeCount'
  > | null
  relation?: string
  repeatCount?: number
  onEditLibraryEntry?: (itemId: IItemCardData['itemId']) => void
}

export type { IItemCardProps }
