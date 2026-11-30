import type { QueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'

const invalidateUserItemQueries = async (
  queryClient: QueryClient,
  itemId: string,
) => {
  const affectedQueryKeys = [
    QUERY_KEYS.item.detail(itemId),
    QUERY_KEYS.collection.all,
    QUERY_KEYS.homeFeed.all,
    QUERY_KEYS.recommendation.itemsPrefix,
    QUERY_KEYS.search.all,
    QUERY_KEYS.userItem.libraryPrefix,
    QUERY_KEYS.user.activityPrefix,
    QUERY_KEYS.user.profilePrefix,
  ]

  await Promise.all(
    affectedQueryKeys.map((queryKey) =>
      queryClient.invalidateQueries({ queryKey }),
    ),
  )
}

export { invalidateUserItemQueries }
