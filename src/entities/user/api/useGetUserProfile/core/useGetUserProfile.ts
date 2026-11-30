import { useQuery } from '@tanstack/react-query'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isNil } from '@shared/functions/checks/isNil'

import type { IUserProfileResponse } from '../types/IUserProfileResponse'

const getUserProfile = async (userId: string, signal?: AbortSignal) => {
  const profile = await fetchData<IUserProfileResponse>({
    path: `/users/${encodeURIComponent(userId)}`,
    signal,
  })

  if (isNil(profile)) {
    throw new Error(getEntitiesText().apiErrors.emptyUserProfileResponse)
  }

  return profile
}

const useGetUserProfile = (userId: string) => {
  return useQuery({
    queryKey: QUERY_KEYS.user.profile(userId),
    queryFn: (context) => {
      const { signal } = context
      return getUserProfile(userId, signal)
    },
  })
}

export { getUserProfile, useGetUserProfile }
