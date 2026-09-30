import { useMutation, useQueryClient } from '@tanstack/react-query'

import { resetSessionQueries } from '@entities/userSession/functions/resetSessionQueries'
import { fetchData } from '@shared/functions/api/fetchData'

import type { ILoginPasswordBody } from '../types/ILoginPasswordBody'

const postLoginPassword = (body: ILoginPasswordBody) => {
  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'POST',
    path: '/auth/login/password',
  })
}

const usePostLoginPassword = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: postLoginPassword,
    gcTime: 0,
    onSuccess: () => resetSessionQueries(queryClient),
  })
}

export { postLoginPassword, usePostLoginPassword }
