import type { IItemNormalized } from '@entities/item/types/IItemNormalized'
import type { IRelationNormalized } from '@entities/relation/types/IRelationNormalized'

interface IItemRelationSideNormalized {
  itemId: string
  roleId: string
  roleNameOverride: string | null
}

interface IItemRelationEntryNormalized extends Pick<
  IItemNormalized,
  'itemId' | 'type' | 'title' | 'posterUrl'
> {
  role: Pick<IRelationNormalized, 'roleId' | 'key' | 'name'>
}

interface IItemRelationNormalized {
  itemRelationId: string
  first: IItemRelationSideNormalized
  second: IItemRelationSideNormalized
}

export type { IItemRelationEntryNormalized, IItemRelationNormalized }
