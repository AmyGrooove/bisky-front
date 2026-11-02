import type { TCollectionType } from '@entities/collection/types/TCollectionType'
import type { TItemType } from '@entities/item/types/TItemType'
import type { TUserItemStatus } from '@entities/userItem/types/TUserItemStatus'

interface ISearchItemViewer {
  status: TUserItemStatus
  rating: number | null
}

interface ISearchItem {
  itemId: string
  type: TItemType
  title: string
  posterUrl: string | null
  ratingAverage: number | null
  viewer: ISearchItemViewer | null
}

interface ISearchUser {
  userId: string
  username: string
  displayName: string
  avatarUrl: string | null
}

interface ISearchCollectionSummary {
  itemCount: number
  ratingAverage: number | null
  ratingsCount: number
}

interface ISearchCollection {
  collectionId: string
  type: TCollectionType
  title: string
  posterUrl: string | null
  author: ISearchUser | null
  isSiteCollection: boolean
  summary: ISearchCollectionSummary
}

interface ISearchResponse {
  items: ISearchItem[]
  collections: ISearchCollection[]
  users: ISearchUser[]
  nextCursor: string | null
}

export type { ISearchResponse }
