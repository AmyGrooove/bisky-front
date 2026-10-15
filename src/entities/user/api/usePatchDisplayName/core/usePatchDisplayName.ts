import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'

import type { IDisplayNameBody } from '../types/IDisplayNameBody'

const patchDisplayName = (body: IDisplayNameBody) => {
  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: '/account/displayName',
  })
}

const usePatchDisplayName = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchDisplayName,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.account.whoami }),
  })
}

export { patchDisplayName, usePatchDisplayName }
