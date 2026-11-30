import { useQuery } from '@tanstack/react-query'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { fetchData } from '@shared/functions/api/fetchData'
import { isNil } from '@shared/functions/checks/isNil'

import type { IJobStatusResponse } from '../types/IJobStatusResponse'

const getJobStatus = async (jobId: string, signal?: AbortSignal) => {
  const job = await fetchData<IJobStatusResponse>({
    credentials: 'include',
    path: `/jobs/${encodeURIComponent(jobId)}`,
    signal,
  })

  if (isNil(job)) {
    throw new Error(ENTITIES_DICTIONARY.apiErrors.emptyJobStatusResponse)
  }

  return job
}

const useGetJobStatus = (jobId: string) => {
  return useQuery({
    gcTime: 0,
    queryKey: QUERY_KEYS.job.status(jobId),
    queryFn: (context) => {
      const { signal } = context
      return getJobStatus(jobId, signal)
    },
    staleTime: 0,
  })
}

export { getJobStatus, useGetJobStatus }
