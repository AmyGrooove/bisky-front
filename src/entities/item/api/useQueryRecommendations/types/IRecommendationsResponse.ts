import type { IItemNormalized } from '@entities/item/types/IItemNormalized'
import type { IItemStatsNormalized } from '@entities/itemStats/types/IItemStatsNormalized'
import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'

interface IRecommendationViewer extends Pick<IUserItemNormalized, 'rating'> {
  status: TLibraryStatus | null
}

interface IRecommendationCard
  extends
    Pick<IItemNormalized, 'itemId' | 'type' | 'title' | 'posterUrl'>,
    Pick<IItemStatsNormalized, 'ratingAverage'> {
  viewer: IRecommendationViewer
}

interface IRecommendationsResponse {
  items: IRecommendationCard[]
  nextCursor: string | null
}

export type { IRecommendationsResponse }
