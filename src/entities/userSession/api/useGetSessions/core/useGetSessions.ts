import { useQuery } from '@tanstack/react-query'

import { DICTIONARY } from '@entities/shared/static/DICTIONARY'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isArray } from '@shared/functions/checks/isArray'

import type { ISessionResponse } from '../types/ISessionResponse'

const getSessions = async (signal?: AbortSignal) => {
  const sessions = await fetchData<ISessionResponse[]>({
    credentials: 'include',
    path: '/auth/sessions',
    signal,
  })

  if (!isArray(sessions)) {
    throw new Error(DICTIONARY.apiErrors.invalidSessionsResponse)
  }

  return sessions
}

const useGetSessions = () => {
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.auth.sessions,
    queryFn: (context) => {
      const { signal } = context
      return getSessions(signal)
    },
    staleTime: 0,
  })
}

export { getSessions, useGetSessions }
