import type { TItemType } from '@entities/item/types/TItemType'
import type { IValueFilter } from '@entities/shared/types/IValueFilter'

interface IHomeFeedBody {
  types?: IValueFilter<TItemType>
}

export type { IHomeFeedBody }
