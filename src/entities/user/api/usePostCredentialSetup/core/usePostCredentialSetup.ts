import { useMutation } from '@tanstack/react-query'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { fetchData } from '@shared/functions/api/fetchData'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isString } from '@shared/functions/checks/isString'

import type { ICredentialSetupResponse } from '../types/ICredentialSetupResponse'
import type { IRequestCredentialSetupBody } from '../types/IRequestCredentialSetupBody'

const postCredentialSetup = async (body: IRequestCredentialSetupBody) => {
  const response = await fetchData<ICredentialSetupResponse>({
    body,
    credentials: 'include',
    method: 'POST',
    path: '/account/credentialSetup',
  })

  if (!isString(response?.jobId) || isEmptyString(response.jobId)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.missingAccountMailJobId)
  }

  return response
}

const usePostCredentialSetup = () => {
  return useMutation({ mutationFn: postCredentialSetup, gcTime: 0 })
}

export { postCredentialSetup, usePostCredentialSetup }
