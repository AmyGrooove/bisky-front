import type { IItemAttemptNormalized } from '@entities/userItem/types/IUserItemNormalized'

type TCreateAttemptBody = Partial<
  Pick<
    IItemAttemptNormalized,
    'isCompleted' | 'progress' | 'unit' | 'startedAt' | 'completedAt'
  >
>

export type { TCreateAttemptBody as ICreateAttemptBody }
