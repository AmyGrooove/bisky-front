import type { ITagItem } from './ITagItem'

interface ITagItemNormalized extends Pick<ITagItem, 'relevanceScore'> {
  tagItemId: string
  tagId: string
  itemId: string
}

export type { ITagItemNormalized }
