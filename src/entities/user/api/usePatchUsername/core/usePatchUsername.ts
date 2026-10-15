import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'

import type { IUsernameBody } from '../types/IUsernameBody'

const patchUsername = (body: IUsernameBody) => {
  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: '/account/username',
  })
}

const usePatchUsername = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchUsername,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.account.whoami }),
  })
}

export { patchUsername, usePatchUsername }
