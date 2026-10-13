import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'

import type { IPasswordBody } from '../types/IPasswordBody'

const patchPassword = (body: IPasswordBody) => {
  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: '/account/password',
  })
}

const usePatchPassword = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchPassword,
    gcTime: 0,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.account.whoami }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.sessions }),
      ])
    },
  })
}

export { patchPassword, usePatchPassword }
