import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import { isNil } from '@shared/functions/checks/isNil'

import type { IRandomFactResponse } from '../types/IRandomFactResponse'

const getRandomFact = async (signal?: AbortSignal, acceptLanguage?: string) => {
  const fact = await fetchData<IRandomFactResponse>({
    acceptLanguage,
    path: '/facts/random',
    signal,
  })

  if (isNil(fact)) {
    throw new Error(getEntitiesText().apiErrors.emptyRandomFactResponse)
  }

  return fact
}

const useGetRandomFact = () => {
  const locale = useContext(TEXT_LOCALE_CONTEXT)
  return useQuery({
    queryKey: QUERY_KEYS.fact.randomForLocale(locale),
    queryFn: (context) => {
      const { signal } = context
      return getRandomFact(signal, locale)
    },
    staleTime: 0,
  })
}

export { getRandomFact, useGetRandomFact }
