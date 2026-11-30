import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isNil } from '@shared/functions/checks/isNil'
import { isString } from '@shared/functions/checks/isString'

import type { IAccessCodeBody } from '../types/IAccessCodeBody'
import type { IAccessCodeResponse } from '../types/IAccessCodeResponse'

const patchAccessCode = async (body: IAccessCodeBody) => {
  const response = await fetchData<IAccessCodeResponse>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: '/account/accessCode',
  })

  if (isNil(response) || !isString(response.accessCode)) {
    throw new Error(getEntitiesText().apiErrors.invalidAccessCodeResponse)
  }

  return response
}

const usePatchAccessCode = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchAccessCode,
    gcTime: 0,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.account.whoami }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.sessions }),
      ])
    },
  })
}

export { patchAccessCode, usePatchAccessCode }
