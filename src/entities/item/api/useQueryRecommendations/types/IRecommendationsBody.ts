import type { TItemType } from '@entities/item/types/TItemType'
import type { IValueFilter } from '@entities/shared/types/IValueFilter'
import type { ITagNormalized } from '@entities/tag/types/ITagNormalized'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'

interface IRecommendationsBody {
  cursor?: string
  types?: IValueFilter<TItemType>
  statuses?: IValueFilter<TLibraryStatus | 'outside'>
  tags?: IValueFilter<ITagNormalized['tagId']>
}

export type { IRecommendationsBody }
