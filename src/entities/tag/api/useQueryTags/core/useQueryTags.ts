import { useQuery } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isNil } from '@shared/functions/checks/isNil'

import type { ITagsBody } from '../types/ITagsBody'
import type { ITagsResponse } from '../types/ITagsResponse'

const queryTags = async (body: ITagsBody = {}, signal?: AbortSignal) => {
  const page = await fetchData<ITagsResponse>({
    body,
    method: 'QUERY',
    path: '/tags',
    signal,
  })

  if (isNil(page)) {
    throw new Error(getEntitiesText().apiErrors.emptyTagsResponse)
  }

  return page
}

const useQueryTags = (body: ITagsBody = {}) => {
  return useQuery({
    queryKey: QUERY_KEYS.tag.search(body),
    queryFn: (context) => {
      const { signal } = context

      return queryTags(body, signal)
    },
  })
}

export { queryTags, useQueryTags }
