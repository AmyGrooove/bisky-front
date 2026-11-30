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
    detail: (collectionId: string, ...language: [locale?: string]) =>
      [
        'collection',
        'detail',
        collectionId.toLowerCase(),
        ...language,
      ] as const,
    editorDetail: (collectionId: string) =>
      ['collection', 'detail', collectionId.toLowerCase(), 'editor'] as const,
    items: (
      collectionId: string,
      ...page: [body?: ICollectionItemsBody, locale?: string]
    ) => ['collection', 'items', collectionId.toLowerCase(), ...page] as const,
  },
  fact: {
    randomForLocale: (locale: string) => ['fact', 'random', locale] as const,
  },
  homeFeed: {
    all: ['homeFeed'],
    feed: (body: IHomeFeedBody, ...language: [locale?: string]) =>
      ['homeFeed', 'feed', body, ...language] as const,
  },
  item: {
    all: ['item'],
    detail: (itemId: string, ...language: [locale?: string]) =>
      ['item', 'detail', itemId.toLowerCase(), ...language] as const,
  },
  job: {
    all: ['job'],
    status: (jobId: string) => ['job', 'status', jobId] as const,
  },
  recommendation: {
    all: ['recommendation'],
    items: (body: IRecommendationsBody, ...language: [locale?: string]) =>
      ['recommendation', 'items', body, ...language] as const,
    itemsPrefix: ['recommendation', 'items'],
    preferences: ['recommendation', 'preferences'],
  },
  search: {
    all: ['search'],
    results: (body: ISearchBody, ...language: [locale?: string]) =>
      ['search', 'results', body, ...language] as const,
  },
  tag: {
    search: (body: ITagsBody, ...language: [locale?: string]) =>
      ['tag', 'search', body, ...language] as const,
  },
  user: {
    activityPrefix: ['user', 'activity'],
    profilePrefix: ['user', 'profile'],
    activity: (
      userId: string,
      body: IUserActivityBody,
      ...language: [locale?: string]
    ) => ['user', 'activity', userId.toLowerCase(), body, ...language] as const,
    profile: (userId: string) => ['user', 'profile', userId] as const,
  },
  userItem: {
    libraryPrefix: ['userItem', 'library'],
    library: (
      userId: string,
      body: IUserLibraryItemsBody,
      ...language: [locale?: string]
    ) =>
      ['userItem', 'library', userId.toLowerCase(), body, ...language] as const,
  },
} as const

export { QUERY_KEYS }
