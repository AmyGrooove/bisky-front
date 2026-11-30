import { useMutation } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { fetchData } from '@shared/functions/api/fetchData'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isString } from '@shared/functions/checks/isString'

import type { IEmailChangeResponse } from '../types/IEmailChangeResponse'
import type { IRequestEmailChangeBody } from '../types/IRequestEmailChangeBody'

const postEmailChange = async (body: IRequestEmailChangeBody) => {
  const response = await fetchData<IEmailChangeResponse>({
    body,
    credentials: 'include',
    method: 'POST',
    path: '/account/emailChange',
  })

  if (!isString(response?.jobId) || isEmptyString(response.jobId)) {
    throw new Error(getEntitiesText().apiErrors.missingAccountMailJobId)
  }

  return response
}

const usePostEmailChange = () => {
  return useMutation({ mutationFn: postEmailChange, gcTime: 0 })
}

export { postEmailChange, usePostEmailChange }
