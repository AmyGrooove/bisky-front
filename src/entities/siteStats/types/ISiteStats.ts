import type { IEntity } from '@entities/shared/types/IEntity'

import type { TSiteStatsKey } from './TSiteStatsKey'

interface ISiteStats extends IEntity {
  key: TSiteStatsKey
  sum: number
  count: number
  average: number | null
}

interface ISiteRatingsStats extends ISiteStats {
  key: 'ratings'
}

interface ISiteCollectionRatingsStats extends ISiteStats {
  key: 'collectionRatings'
  revision: number
}

type TSiteStats = ISiteRatingsStats | ISiteCollectionRatingsStats

export type {
  ISiteStats,
  ISiteRatingsStats,
  ISiteCollectionRatingsStats,
  TSiteStats,
}
