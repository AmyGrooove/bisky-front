import { useMutation, useQueryClient } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { resetSessionQueries } from '@entities/userSession/functions/resetSessionQueries'
import { fetchData } from '@shared/functions/api/fetchData'
import { isNil } from '@shared/functions/checks/isNil'

import type { IRegisterResponse } from '../types/IRegisterResponse'

const postRegister = async () => {
  const registration = await fetchData<IRegisterResponse>({
    credentials: 'include',
    method: 'POST',
    path: '/auth/register',
  })

  if (isNil(registration)) {
    throw new Error(getEntitiesText().apiErrors.emptyRegistrationResponse)
  }

  return registration
}

const usePostRegister = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: postRegister,
    gcTime: 0,
    onSuccess: () => resetSessionQueries(queryClient),
  })
}

export { postRegister, usePostRegister }
