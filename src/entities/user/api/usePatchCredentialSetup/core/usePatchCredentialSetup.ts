import { useMutation } from '@tanstack/react-query'

import { fetchData } from '@shared/functions/api/fetchData'

import type { IConfirmCredentialSetupBody } from '../types/IConfirmCredentialSetupBody'

const patchCredentialSetup = (body: IConfirmCredentialSetupBody) => {
  return fetchData<void>({
    body,
    credentials: 'include',
    method: 'PATCH',
    path: '/account/credentialSetup',
  })
}

const usePatchCredentialSetup = () => {
  return useMutation({ mutationFn: patchCredentialSetup, gcTime: 0 })
}

export { patchCredentialSetup, usePatchCredentialSetup }
