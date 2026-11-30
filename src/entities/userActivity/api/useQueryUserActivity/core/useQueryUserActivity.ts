import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'
import { isNil } from '@shared/functions/checks/isNil'

import type { IQueryUserActivityProps } from '../types/IQueryUserActivityProps'
import type { IUserActivityResponse } from '../types/IUserActivityResponse'

const queryUserActivity = async (
  props: IQueryUserActivityProps,
  signal?: AbortSignal,
  acceptLanguage?: string,
) => {
  const { userId, body = {} } = props

  if (!isMongoObjectId(userId)) {
    throw new Error(getEntitiesText().apiErrors.invalidUserId)
  }

  const page = await fetchData<IUserActivityResponse>({
    acceptLanguage,
    body: { cursor: body.cursor },
    method: 'QUERY',
    path: `/users/${userId}/activity`,
    signal,
  })

  if (isNil(page)) {
    throw new Error(getEntitiesText().apiErrors.emptyUserActivityResponse)
  }

  return page
}

const useQueryUserActivity = (props: IQueryUserActivityProps) => {
  const locale = useContext(TEXT_LOCALE_CONTEXT)
  const { userId, body = {} } = props

  return useQuery({
    queryKey: QUERY_KEYS.user.activity(userId, { cursor: body.cursor }, locale),
    queryFn: (context) => {
      const { signal } = context

      return queryUserActivity({ userId, body }, signal, locale)
    },
  })
}

export { queryUserActivity, useQueryUserActivity }
