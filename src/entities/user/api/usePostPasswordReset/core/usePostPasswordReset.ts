import { useMutation } from '@tanstack/react-query'

import { fetchData } from '@shared/functions/api/fetchData'

import type { IPasswordResetBody } from '../types/IPasswordResetBody'

const postPasswordReset = (body: IPasswordResetBody) => {
  return fetchData<void>({ body, method: 'POST', path: '/auth/password/reset' })
}

const usePostPasswordReset = () => {
  return useMutation({ mutationFn: postPasswordReset })
}

export { postPasswordReset, usePostPasswordReset }
