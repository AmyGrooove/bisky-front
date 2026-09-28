import type { ICollectionItemsBody } from '@entities/itemCollection/api/useQueryCollectionItems'
import type { IHomeFeedBody } from '@entities/shared/api/useQueryHomeFeed'
import type { IRecommendationsBody } from '@entities/item/api/useQueryRecommendations'
import type { ISearchBody } from '@entities/shared/api/useQuerySearch'
import type { ITagsBody } from '@entities/tag/api/useQueryTags'
import type { IUserActivityBody } from '@entities/userActivity/api/useQueryUserActivity'
import type { IUserLibraryItemsBody } from '@entities/userItem/api/useQueryUserLibraryItems'

const QUERY_KEYS = {
  account: {
    whoami: ['account', 'whoami'],
  },
  auth: {
    sessions: ['auth', 'sessions'],
  },
  collection: {
    all: ['collection'],
    detail: (collectionId: string) =>
      ['collection', 'detail', collectionId.toLowerCase()] as const,
    editorDetail: (collectionId: string) =>
      ['collection', 'detail', collectionId.toLowerCase(), 'editor'] as const,
    items: (collectionId: string, ...page: [body?: ICollectionItemsBody]) =>
      ['collection', 'items', collectionId.toLowerCase(), ...page] as const,
  },
  fact: {
    random: ['fact', 'random'],
  },
  homeFeed: {
    all: ['homeFeed'],
    feed: (body: IHomeFeedBody) => ['homeFeed', 'feed', body] as const,
  },
  item: {
    all: ['item'],
    detail: (itemId: string) =>
      ['item', 'detail', itemId.toLowerCase()] as const,
  },
  job: {
    all: ['job'],
    status: (jobId: string) => ['job', 'status', jobId] as const,
  },
  recommendation: {
    all: ['recommendation'],
    items: (body: IRecommendationsBody) =>
      ['recommendation', 'items', body] as const,
    itemsPrefix: ['recommendation', 'items'],
    preferences: ['recommendation', 'preferences'],
  },
  search: {
    all: ['search'],
    results: (body: ISearchBody) => ['search', 'results', body] as const,
  },
  tag: {
    search: (body: ITagsBody) => ['tag', 'search', body] as const,
  },
  user: {
    activityPrefix: ['user', 'activity'],
    profilePrefix: ['user', 'profile'],
    activity: (userId: string, body: IUserActivityBody) =>
      ['user', 'activity', userId.toLowerCase(), body] as const,
    profile: (userId: string) => ['user', 'profile', userId] as const,
  },
  userItem: {
    libraryPrefix: ['userItem', 'library'],
    library: (userId: string, body: IUserLibraryItemsBody) =>
      ['userItem', 'library', userId.toLowerCase(), body] as const,
  },
} as const

export { QUERY_KEYS }
