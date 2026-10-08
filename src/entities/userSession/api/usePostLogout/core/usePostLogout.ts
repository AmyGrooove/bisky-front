import { useMutation, useQueryClient } from '@tanstack/react-query'

import { resetSessionQueries } from '@entities/userSession/functions/resetSessionQueries'
import { fetchData } from '@shared/functions/api/fetchData'

const postLogout = () => {
  return fetchData<void>({
    credentials: 'include',
    method: 'POST',
    path: '/auth/logout',
  })
}

const usePostLogout = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: postLogout,
    onSuccess: () => resetSessionQueries(queryClient),
  })
}

export { postLogout, usePostLogout }
