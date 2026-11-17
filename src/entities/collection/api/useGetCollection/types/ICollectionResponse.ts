import type { ILanguageText } from '@entities/shared/types/ILanguageText'
import type { TCollectionType } from '@entities/collection/types/TCollectionType'

interface ICollectionAuthor {
  userId: string
  username: string
  avatarUrl: string | null
  displayName: string
}

interface ICollectionGroupBlock<TText> {
  blockId: string
  type: 'group'
  title: TText | null
  description: TText | null
}

interface ICollectionTextBlock<TText> {
  blockId: string
  type: 'text'
  content: TText
}

interface ICollectionSummary {
  itemCount: number
  ratingAverage: number | null
  ratingsCount: number
  favoritesCount: number
}

interface ICollectionViewer {
  isFavorite: boolean
  isFollowed: boolean
  rating: number | null
  isHidden: boolean
  progress: number
}

interface ICollectionResponse<TTitle = string, TDescription = string | null> {
  author: ICollectionAuthor | null
  isSiteCollection: boolean
  type: TCollectionType
  title: TTitle
  description: TDescription
  posterUrl: string | null
  blocks: (ICollectionGroupBlock<TDescription> | ICollectionTextBlock<TTitle>)[]
  createdAt: string
  updatedAt: string
  summary: ICollectionSummary
  version: number

  viewer?: ICollectionViewer
}

type TCollectionEditorResponse = ICollectionResponse<
  ILanguageText,
  ILanguageText
>

export type { ICollectionResponse, TCollectionEditorResponse }
