import { useQuery } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isMongoObjectId } from '@shared/functions/checks/isMongoObjectId'
import { isNil } from '@shared/functions/checks/isNil'

import type { IQueryUserActivityProps } from '../types/IQueryUserActivityProps'
import type { IUserActivityResponse } from '../types/IUserActivityResponse'

const queryUserActivity = async (
  props: IQueryUserActivityProps,
  signal?: AbortSignal,
) => {
  const { userId, body = {} } = props

  if (!isMongoObjectId(userId)) {
    throw new Error(getEntitiesText().apiErrors.invalidUserId)
  }

  const page = await fetchData<IUserActivityResponse>({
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
  const { userId, body = {} } = props

  return useQuery({
    queryKey: QUERY_KEYS.user.activity(userId, { cursor: body.cursor }),
    queryFn: (context) => {
      const { signal } = context

      return queryUserActivity({ userId, body }, signal)
    },
  })
}

export { queryUserActivity, useQueryUserActivity }
