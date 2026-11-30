import type { ICollectionNormalized } from '@entities/collection/types/ICollectionNormalized'
import type { IFactNormalized } from '@entities/fact/types/IFactNormalized'
import type { IUserNormalized } from '@entities/user/types/IUserNormalized'

interface IHomeFeedFact extends Pick<IFactNormalized, 'factId' | 'text'> {
  type: 'fact'
  author: Pick<IUserNormalized, 'userId' | 'displayName' | 'avatarUrl'> | null
}

interface IHomeFeedCollection extends Pick<
  ICollectionNormalized,
  'collectionId'
> {
  type: 'collection'
}

interface IHomeFeedResponse {
  dailyFeedDate: string
  libraryContinueStatus: 'inProgress' | 'onHold' | 'planned' | 'none' | null
  blocks: (IHomeFeedFact | IHomeFeedCollection)[]
}

export type { IHomeFeedResponse }
