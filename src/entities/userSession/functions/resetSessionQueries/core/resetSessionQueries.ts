import type { QueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'

const resetSessionQueries = async (queryClient: QueryClient) => {
  const sessionQueryKeys = [
    QUERY_KEYS.account.whoami,
    QUERY_KEYS.auth.sessions,
    QUERY_KEYS.collection.all,
    QUERY_KEYS.homeFeed.all,
    QUERY_KEYS.item.all,
    QUERY_KEYS.job.all,
    QUERY_KEYS.recommendation.all,
    QUERY_KEYS.search.all,
    QUERY_KEYS.userItem.libraryPrefix,
  ]

  await Promise.all(
    sessionQueryKeys.map((queryKey) => queryClient.resetQueries({ queryKey })),
  )
}

export { resetSessionQueries }
