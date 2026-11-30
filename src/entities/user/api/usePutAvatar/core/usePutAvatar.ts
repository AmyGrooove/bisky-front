import { useMutation, useQueryClient } from '@tanstack/react-query'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isString } from '@shared/functions/checks/isString'

import type { IAvatarBody } from '../types/IAvatarBody'
import type { IAvatarResponse } from '../types/IAvatarResponse'

const putAvatar = async (body: IAvatarBody) => {
  const { avatar } = body

  const formData = new FormData()
  formData.set('avatar', avatar)

  const response = await fetchData<IAvatarResponse>({
    body: formData,
    credentials: 'include',
    method: 'PUT',
    path: '/account/avatar',
  })

  if (!isString(response?.avatarUrl)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.invalidAvatarResponse)
  }

  return response
}

const usePutAvatar = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: putAvatar,
    gcTime: 0,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.account.whoami }),
  })
}

export { putAvatar, usePutAvatar }
