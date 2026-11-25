import type { TUserItemStatus } from '@entities/userItem/types/TUserItemStatus'

const DICTIONARY = {
  apiErrors: {
    emptyCollectionItemsResponse: 'Collection items response is empty',
    emptyCollectionResponse: 'Collection response is empty',
    emptyHomeFeedResponse: 'Home feed response is empty',
    emptyItemResponse: 'Item response is empty',
    emptyJobStatusResponse: 'Job status response is empty',
    emptyRandomFactResponse: 'Random fact response is empty',
    emptyRecommendationsResponse: 'Recommendations response is empty',
    emptyRegistrationResponse: 'Registration response is empty',
    emptySearchResponse: 'Search response is empty',
    emptyTagsResponse: 'Tags response is empty',
    emptyUserActivityResponse: 'User activity response is empty',
    emptyUserLibraryResponse: 'User library response is empty',
    emptyUserProfileResponse: 'User profile response is empty',
    emptyWhoamiResponse: 'Whoami response is empty',
    invalidAccessCodeResponse: 'Invalid access code response',
    invalidAttemptId: 'Invalid attempt ID',
    invalidAvatarResponse: 'Invalid avatar response',
    invalidCollectionCreationResponse: 'Invalid collection creation response',
    invalidCollectionId: 'Invalid collection ID',
    invalidCollectionResponse: 'Invalid collection response',
    invalidCollectionVersion: 'Invalid collection version',
    invalidItemId: 'Invalid item ID',
    invalidRecommendationPreferencesResponse:
      'Invalid recommendation preferences response',
    invalidSessionId: 'Invalid session ID',
    invalidSessionsResponse: 'Invalid sessions response',
    invalidUserId: 'Invalid user ID',
    missingAccountMailJobId: 'Account mail response is missing jobId',
  },
  item: {
    card: {
      untitled: 'Без названия',
      editLibraryEntry: 'Изменить запись в библиотеке',
      addToLibrary: 'Добавить в библиотеку',
    },
  },
  userItem: {
    status: {
      planned: 'Запланировано',
      inProgress: 'В процессе',
      onHold: 'Отложено',
      completed: 'Завершено',
      dropped: 'Брошено',
      skipped: 'Пропущено',
      blocked: 'Заблокировано',
    } satisfies Record<TUserItemStatus, string>,
  },
} as const

export { DICTIONARY }
