import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'

import type { ISettingsBody } from '../types/ISettingsBody'

const patchSettings = (body: ISettingsBody) => {
  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: '/account/settings',
  })
}

const usePatchSettings = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchSettings,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.account.whoami }),
  })
}

export { patchSettings, usePatchSettings }
