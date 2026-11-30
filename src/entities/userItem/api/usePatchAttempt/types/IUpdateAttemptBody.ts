import type { IItemAttemptNormalized } from '@entities/userItem/types/IUserItemNormalized'

type TUpdateAttemptBody = Partial<
  Pick<
    IItemAttemptNormalized,
    'isCompleted' | 'progress' | 'unit' | 'startedAt' | 'completedAt'
  >
>

export type { TUpdateAttemptBody as IUpdateAttemptBody }
