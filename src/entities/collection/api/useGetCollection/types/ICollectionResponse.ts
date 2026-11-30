import type { ICollectionNormalized } from '@entities/collection/types/ICollectionNormalized'
import type { ILanguageText } from '@entities/shared/types/ILanguageText'
import type { IUserCollectionNormalized } from '@entities/userCollection/types/IUserCollectionNormalized'

interface ICollectionViewer extends Pick<
  IUserCollectionNormalized,
  'isFavorite' | 'isFollowed' | 'rating' | 'isHidden'
> {
  progress: number
}

interface ICollectionResponse<
  TTitle = string,
  TDescription = string | null,
> extends Pick<
  ICollectionNormalized<TTitle, TDescription>,
  | 'author'
  | 'isSiteCollection'
  | 'type'
  | 'title'
  | 'description'
  | 'posterUrl'
  | 'blocks'
  | 'createdAt'
  | 'updatedAt'
  | 'summary'
  | 'version'
> {
  viewer?: ICollectionViewer
}

type TCollectionEditorResponse = ICollectionResponse<
  ILanguageText,
  ILanguageText
>

export type { ICollectionResponse, TCollectionEditorResponse }
