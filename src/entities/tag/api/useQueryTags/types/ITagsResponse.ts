import type { TTagGroup } from '@entities/tag/types/TTagGroup'

interface ITagResult {
  tagId: string
  key: string
  group: TTagGroup | null
  name: string | null
}

interface ITagsResponse {
  items: ITagResult[]
  nextCursor: string | null
}

export type { ITagsResponse }
