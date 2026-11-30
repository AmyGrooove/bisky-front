import type { IItemCollection } from './IItemCollection'

interface IItemCollectionNormalized extends Pick<
  IItemCollection,
  'collectionId' | 'position' | 'relevanceScore' | 'note' | 'groupId'
> {
  itemCollectionId: string
  itemId: string
}

export type { IItemCollectionNormalized }
