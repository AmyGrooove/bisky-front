interface IJobStatusResponse {
  jobId: string
  state:
    'queued' | 'running' | 'cancelling' | 'cancelled' | 'completed' | 'failed'
  progress: number
  attempt: number
  createdAt: string

  startedAt?: string
  finishedAt?: string
  errorCode?: 'JOB_FAILED'
}

export type { IJobStatusResponse }
