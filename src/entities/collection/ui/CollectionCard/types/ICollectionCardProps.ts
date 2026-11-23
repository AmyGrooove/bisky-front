import type { ILanguageText } from '@entities/shared/types/ILanguageText'
import type { ICollectionResponse } from '@entities/collection/api/useGetCollection'
import type { Route } from 'next'

interface ICollectionCardData extends Pick<ICollectionResponse, 'posterUrl'> {
  title: ICollectionResponse['title'] | ILanguageText
  author:
    | (Pick<
        NonNullable<ICollectionResponse['author']>,
        'displayName' | 'avatarUrl'
      > &
        Partial<Pick<NonNullable<ICollectionResponse['author']>, 'userId'>>)
    | null
  summary: Pick<ICollectionResponse['summary'], 'itemCount' | 'ratingAverage'>

  viewer?: Pick<NonNullable<ICollectionResponse['viewer']>, 'rating'>
}

interface ICollectionCardProps {
  collection: ICollectionCardData

  className?: string
  href?: Route
  variant?: 'big' | 'small'
}

export type { ICollectionCardProps }
