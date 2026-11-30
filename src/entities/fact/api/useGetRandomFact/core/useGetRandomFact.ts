import { useQuery } from '@tanstack/react-query'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isNil } from '@shared/functions/checks/isNil'

import type { IRandomFactResponse } from '../types/IRandomFactResponse'

const getRandomFact = async (signal?: AbortSignal) => {
  const fact = await fetchData<IRandomFactResponse>({
    path: '/facts/random',
    signal,
  })

  if (isNil(fact)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.emptyRandomFactResponse)
  }

  return fact
}

const useGetRandomFact = () => {
  return useQuery({
    queryKey: QUERY_KEYS.fact.random,
    queryFn: (context) => {
      const { signal } = context
      return getRandomFact(signal)
    },
    staleTime: 0,
  })
}

export { getRandomFact, useGetRandomFact }
