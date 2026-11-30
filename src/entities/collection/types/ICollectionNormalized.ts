import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

import type { ICollection } from './ICollection'

interface ICollectionGroupBlockNormalized<TDescription = string | null> {
  blockId: string
  type: 'group'
  title: TDescription | null
  description: TDescription | null
}

interface ICollectionTextBlockNormalized<TText = string> {
  blockId: string
  type: 'text'
  content: TText
}

type TCollectionBlockNormalized<TText = string, TDescription = string | null> =
  | ICollectionGroupBlockNormalized<TDescription>
  | ICollectionTextBlockNormalized<TText>

interface ICollectionSummaryNormalized {
  itemCount: number
  ratingAverage: number | null
  ratingsCount: number
  favoritesCount: number
}

interface ICollectionNormalized<
  TTitle = string,
  TDescription = string | null,
> extends Pick<ICollection, 'type' | 'version' | 'createdAt' | 'updatedAt'> {
  collectionId: string
  author: Pick<
    IUserNormalized,
    'userId' | 'username' | 'avatarUrl' | 'displayName'
  > | null
  isSiteCollection: boolean
  title: TTitle
  description: TDescription
  posterUrl: string | null
  blocks: TCollectionBlockNormalized<TTitle, TDescription>[]
  summary: ICollectionSummaryNormalized
}

export type {
  ICollectionGroupBlockNormalized,
  ICollectionNormalized,
  ICollectionSummaryNormalized,
  ICollectionTextBlockNormalized,
  TCollectionBlockNormalized,
}
