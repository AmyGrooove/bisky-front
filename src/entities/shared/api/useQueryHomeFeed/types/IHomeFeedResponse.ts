interface IHomeFeedFactAuthor {
  userId: string
  displayName: string
  avatarUrl: string | null
}

interface IHomeFeedFact {
  type: 'fact'
  factId: string
  text: string
  author: IHomeFeedFactAuthor | null
}

interface IHomeFeedCollection {
  type: 'collection'
  collectionId: string
}

interface IHomeFeedResponse {
  dailyFeedDate: string
  libraryContinueStatus: 'inProgress' | 'onHold' | 'planned' | 'none' | null
  blocks: (IHomeFeedFact | IHomeFeedCollection)[]
}

export type { IHomeFeedResponse }
