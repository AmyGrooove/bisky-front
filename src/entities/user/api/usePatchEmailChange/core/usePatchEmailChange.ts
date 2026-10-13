import { useMutation } from '@tanstack/react-query'

import { fetchData } from '@shared/functions/api/fetchData'

import type { IConfirmEmailChangeBody } from '../types/IConfirmEmailChangeBody'

const patchEmailChange = (body: IConfirmEmailChangeBody) => {
  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: '/account/emailChange',
  })
}

const usePatchEmailChange = () => {
  return useMutation({ mutationFn: patchEmailChange, gcTime: 0 })
}

export { patchEmailChange, usePatchEmailChange }
