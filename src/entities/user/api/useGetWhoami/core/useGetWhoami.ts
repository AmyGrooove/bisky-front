import { useQuery } from '@tanstack/react-query'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isNil } from '@shared/functions/checks/isNil'

import type { IWhoamiResponse } from '../types/IWhoamiResponse'

const getWhoami = async (signal?: AbortSignal) => {
  const account = await fetchData<IWhoamiResponse>({
    credentials: 'include',
    path: '/account/whoami',
    signal,
  })

  if (isNil(account)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.emptyWhoamiResponse)
  }

  return account
}

const useGetWhoami = () => {
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.account.whoami,
    queryFn: (context) => {
      const { signal } = context
      return getWhoami(signal)
    },
    staleTime: 0,
  })
}

export { getWhoami, useGetWhoami }
