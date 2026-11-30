import type { ICollectionNormalized } from '@entities/collection/types/ICollectionNormalized'
import type { IUserCollectionNormalized } from '@entities/userCollection/types/IUserCollectionNormalized'
import type { Route } from 'next'

interface ICollectionCardData extends Pick<
  ICollectionNormalized,
  'title' | 'posterUrl'
> {
  author:
    | (Pick<
        NonNullable<ICollectionNormalized['author']>,
        'displayName' | 'avatarUrl'
      > &
        Partial<Pick<NonNullable<ICollectionNormalized['author']>, 'userId'>>)
    | null
  summary: Pick<ICollectionNormalized['summary'], 'itemCount' | 'ratingAverage'>

  viewer?: Pick<IUserCollectionNormalized, 'rating'>
}

interface ICollectionCardProps {
  data: ICollectionCardData

  className?: string
  href?: Route
  variant?: 'big' | 'small'
}

export type { ICollectionCardProps }
