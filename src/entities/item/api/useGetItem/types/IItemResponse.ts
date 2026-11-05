import type { TItemType } from '@entities/item/types/TItemType'
import type { TTagGroup } from '@entities/tag/types/TTagGroup'
import type { TAttemptUnit } from '@entities/userItem/types/TAttemptUnit'
import type { TUserItemStatus } from '@entities/userItem/types/TUserItemStatus'

interface IItemMedia {
  posterUrls: string[]
  screenshotUrls: string[]
  trailerUrls: string[]
}

interface IItemTag {
  tagId: string
  key: string
  group: TTagGroup | null
  name: string | null
}

interface IItemRelationRole {
  roleId: string
  key: string
  name: string | null
}

interface IItemRelation {
  itemId: string
  type: TItemType
  title: string
  posterUrl: string | null
  role: IItemRelationRole
}

interface IItemStatusCounts {
  planned: number
  inProgress: number
  onHold: number
  completed: number
  dropped: number
}

interface IItemSummary {
  ratingAverage: number | null
  ratingsCount: number
  favoritesCount: number
  statusCounts: IItemStatusCounts
}

interface IItemMovie {
  duration: number | null
}

interface IItemSeries {
  episodeCount: number | null
  releasedEpisodeCount: number | null
  episodeDuration: number | null
  lastReleasedEpisodeAt: string | null
  nextEpisodeAt: string | null
}

interface IItemGame {
  mainStoryDuration: number | null
  fullCompletionDuration: number | null
}

interface IItemDetails {
  movie: IItemMovie | null
  series: IItemSeries | null
  game: IItemGame | null
}

interface IItemViewerAttempt {
  attemptId: string
  isCompleted: boolean
  progress: number | null
  unit: TAttemptUnit
  startedAt: string | null
  completedAt: string | null
}

interface IItemViewer {
  userItemId: string
  status: TUserItemStatus
  rating: number | null
  isFavorite: boolean
  note: string | null
  attempts: IItemViewerAttempt[]
}

interface IItemResponse {
  type: TItemType
  title: string
  media: IItemMedia
  description: string | null
  aliases: string[]
  tags: IItemTag[]
  relations: IItemRelation[]
  summary: IItemSummary
  releaseDate: string | null
  ageRestriction: '0' | '6' | '12' | '16' | '18' | '18++' | null
  details: IItemDetails

  viewer?: IItemViewer | null
}

export type { IItemResponse }
