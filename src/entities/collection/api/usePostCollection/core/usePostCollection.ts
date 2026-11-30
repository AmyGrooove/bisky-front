import { useMutation } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'
import { isNil } from '@shared/functions/checks/isNil'

import type { ICreateCollectionBody } from '../types/ICreateCollectionBody'
import type { ICreateCollectionResponse } from '../types/ICreateCollectionResponse'

const postCollection = async (body: ICreateCollectionBody) => {
  const response = await fetchData<ICreateCollectionResponse>({
    body,
    credentials: 'include',
    method: 'POST',
    path: '/collections',
  })

  if (isNil(response) || !isMongoObjectId(response.collectionId)) {
    throw new Error(
      getEntitiesText().apiErrors.invalidCollectionCreationResponse,
    )
  }

  return response
}

const usePostCollection = () => {
  return useMutation({ mutationFn: postCollection })
}

export { postCollection, usePostCollection }
