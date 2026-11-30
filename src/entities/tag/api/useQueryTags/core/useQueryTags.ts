import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import { isNil } from '@shared/functions/checks/isNil'

import type { ITagsBody } from '../types/ITagsBody'
import type { ITagsResponse } from '../types/ITagsResponse'

const queryTags = async (
  body: ITagsBody = {},
  signal?: AbortSignal,
  acceptLanguage?: string,
) => {
  const page = await fetchData<ITagsResponse>({
    acceptLanguage,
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
  const locale = useContext(TEXT_LOCALE_CONTEXT)
  return useQuery({
    queryKey: QUERY_KEYS.tag.search(body, locale),
    queryFn: (context) => {
      const { signal } = context

      return queryTags(body, signal, locale)
    },
  })
}

export { queryTags, useQueryTags }
