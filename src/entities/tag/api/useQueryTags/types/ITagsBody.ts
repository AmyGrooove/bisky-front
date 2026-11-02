import type { IValueFilter } from '@entities/shared/types/IValueFilter'
import type { TTagGroup } from '@entities/tag/types/TTagGroup'

interface ITagsBody {
  search?: string
  groups?: IValueFilter<TTagGroup | null>[]
  cursor?: string
}

export type { ITagsBody }
