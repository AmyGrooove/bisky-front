import type {
  ICollectionResponse,
  TCollectionEditorResponse,
} from '@entities/collection/api/useGetCollection'
import type { Route } from 'next'

interface ICollectionCardData extends Pick<
  ICollectionResponse<
    ICollectionResponse['title'] | TCollectionEditorResponse['title']
  >,
  'title' | 'posterUrl'
> {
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
  data: ICollectionCardData

  className?: string
  href?: Route
  variant?: 'big' | 'small'
}

export type { ICollectionCardProps }
