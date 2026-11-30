import type { ITag } from './ITag'

interface ITagNormalized extends Pick<ITag, 'key' | 'group' | 'aliases'> {
  tagId: string
  name: string | null
  description: string | null
  parentIds: string[]
}

export type { ITagNormalized }
