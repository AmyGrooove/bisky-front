import type { IItemBan } from './IItemBan'

interface IItemBanNormalized extends Pick<
  IItemBan,
  'countries' | 'reason' | 'createdAt' | 'updatedAt'
> {
  itemBanId: string
  itemId: string
}

export type { IItemBanNormalized }
