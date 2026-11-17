import type { IEntity } from '@entities/shared/types/IEntity'

interface IItemCollection extends IEntity {
  collectionId: string
  item: string
  position: number
  relevanceScore: number | null
  note: string | null
  groupId: string
}

export type { IItemCollection }
