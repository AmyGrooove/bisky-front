import type { IEntity } from '@entities/shared/types/IEntity'
import type { ILanguageText } from '@entities/shared/types/ILanguageText'
import type { IMediaSrc } from '@entities/shared/types/IMediaSrc'

import type { TAgeRestriction } from './TAgeRestriction'
import type { TItemType } from './TItemType'

interface IItemMovie {
  duration: number
}

interface IItemSeries {
  episodeCount: number
  releasedEpisodeCount: number
  episodeDuration: number
  lastReleasedEpisodeAt: string | null
  nextEpisodeAt: string
}

interface IItemGame {
  mainStoryDuration: number
  fullCompletionDuration: number
}

interface IItem extends IEntity {
  type: TItemType
  title: ILanguageText
  aliases: string[]
  description: ILanguageText
  media: IMediaSrc[]
  releaseDate: string | null
  ageRestriction: TAgeRestriction | null
  movie: IItemMovie | null
  series: IItemSeries | null
  game: IItemGame | null
  deletedAt: string | null
}

export type { IItem, IItemGame, IItemMovie, IItemSeries }
