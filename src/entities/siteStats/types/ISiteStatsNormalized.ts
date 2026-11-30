import type { ISiteCollectionRatingsStats, ISiteStats } from './ISiteStats'

interface ISiteStatsNormalized extends Pick<
  ISiteStats,
  'key' | 'sum' | 'count' | 'average' | 'updatedAt'
> {
  siteStatsId: string
}

interface ISiteCollectionRatingsStatsNormalized extends ISiteStatsNormalized {
  key: ISiteCollectionRatingsStats['key']
  revision: ISiteCollectionRatingsStats['revision']
}

export type { ISiteCollectionRatingsStatsNormalized, ISiteStatsNormalized }
