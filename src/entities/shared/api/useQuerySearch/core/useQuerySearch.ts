import { useQuery } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isNil } from '@shared/functions/checks/isNil'

import type { ISearchBody } from '../types/ISearchBody'
import type { ISearchResponse } from '../types/ISearchResponse'

const querySearch = async (body: ISearchBody = {}, signal?: AbortSignal) => {
  const response = await fetchData<ISearchResponse>({
    body,
    credentials: 'include',
    method: 'QUERY',
    path: '/search',
    signal,
  })

  if (isNil(response)) {
    throw new Error(getEntitiesText().apiErrors.emptySearchResponse)
  }

  return response
}

const useQuerySearch = (body: ISearchBody = {}) => {
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.search.results(body),
    queryFn: (context) => {
      const { signal } = context

      return querySearch(body, signal)
    },
    staleTime: 0,
  })
}

export { querySearch, useQuerySearch }
