import { useMutation, useQueryClient } from '@tanstack/react-query'

import { resetSessionQueries } from '@entities/userSession/functions/resetSessionQueries'
import { fetchData } from '@shared/functions/api/fetchData'

import type { IConfirmPasswordResetBody } from '../types/IConfirmPasswordResetBody'

const patchPasswordReset = (body: IConfirmPasswordResetBody) => {
  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: '/auth/password/reset',
  })
}

const usePatchPasswordReset = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: patchPasswordReset,
    onSuccess: () => resetSessionQueries(queryClient),
  })
}

export { patchPasswordReset, usePatchPasswordReset }
