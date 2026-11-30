import type { ITagNormalized } from '@entities/tag/types/ITagNormalized'

interface ITagsResponse {
  items: Pick<ITagNormalized, 'tagId' | 'key' | 'group' | 'name'>[]
  nextCursor: string | null
}

export type { ITagsResponse }
