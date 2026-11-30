import type { IItemStatsNormalized } from '@entities/itemStats/types/IItemStatsNormalized'
import type { ITagNormalized } from '@entities/tag/types/ITagNormalized'

import type { IItem } from './IItem'

interface IItemMediaNormalized {
  posterUrls: string[]
  screenshotUrls: string[]
  trailerUrls: string[]
}

interface IItemMovieNormalized {
  duration: number | null
}

interface IItemSeriesNormalized {
  episodeCount: number | null
  releasedEpisodeCount: number | null
  episodeDuration: number | null
  lastReleasedEpisodeAt: string | null
  nextEpisodeAt: string | null
}

interface IItemGameNormalized {
  mainStoryDuration: number | null
  fullCompletionDuration: number | null
}

interface IItemDetailsNormalized {
  movie: IItemMovieNormalized | null
  series: IItemSeriesNormalized | null
  game: IItemGameNormalized | null
}

interface IItemNormalized extends Pick<
  IItem,
  'type' | 'aliases' | 'releaseDate' | 'ageRestriction'
> {
  itemId: string
  title: string
  description: string | null
  posterUrl: string | null
  media: IItemMediaNormalized
  tags: Pick<ITagNormalized, 'tagId' | 'key' | 'group' | 'name'>[]
  summary: Pick<
    IItemStatsNormalized,
    'ratingAverage' | 'ratingsCount' | 'favoritesCount' | 'statusCounts'
  >
  details: IItemDetailsNormalized
}

export type { IItemNormalized, IItemDetailsNormalized }
