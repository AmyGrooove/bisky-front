import type { IItemAttempt, IUserItem } from './IUserItem'

interface IItemAttemptNormalized extends Pick<
  IItemAttempt,
  'progress' | 'unit' | 'startedAt' | 'completedAt' | 'isCompleted'
> {
  attemptId: string
}

interface IUserItemNormalized extends Pick<
  IUserItem,
  | 'status'
  | 'rating'
  | 'isFavorite'
  | 'note'
  | 'expiresAt'
  | 'createdAt'
  | 'updatedAt'
> {
  userItemId: string
  userId: string
  itemId: string
  attempts: IItemAttemptNormalized[]
}

export type { IItemAttemptNormalized, IUserItemNormalized }
