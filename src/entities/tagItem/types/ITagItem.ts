import type { IEntity } from '@entities/shared/types/IEntity'

interface ITagItem extends IEntity {
  item: string
  tag: string
  relevanceScore: number
}

export type { ITagItem }
