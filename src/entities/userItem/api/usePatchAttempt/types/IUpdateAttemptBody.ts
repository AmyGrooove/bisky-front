import type { TAttemptUnit } from '@entities/userItem/types/TAttemptUnit'

interface IUpdateAttemptBody {
  isCompleted?: boolean
  progress?: number | null
  unit?: TAttemptUnit
  startedAt?: string | null
  completedAt?: string | null
}

export type { IUpdateAttemptBody }
