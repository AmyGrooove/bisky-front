import { useMutation, useQueryClient } from '@tanstack/react-query'

import { resetSessionQueries } from '@entities/userSession/functions/resetSessionQueries'
import { fetchData } from '@shared/functions/api/fetchData'

import type { ILoginCodeBody } from '../types/ILoginCodeBody'

const postLoginCode = (body: ILoginCodeBody) => {
  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'POST',
    path: '/auth/login/code',
  })
}

const usePostLoginCode = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: postLoginCode,
    gcTime: 0,
    onSuccess: () => resetSessionQueries(queryClient),
  })
}

export { postLoginCode, usePostLoginCode }
