import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'

const deleteAvatar = () => {
  return fetchData<void>({
    credentials: 'include',
    method: 'DELETE',
    path: '/account/avatar',
  })
}

const useDeleteAvatar = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteAvatar,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.account.whoami }),
  })
}

export { deleteAvatar, useDeleteAvatar }
