import type { IUpdateAttemptBody } from './IUpdateAttemptBody'

interface IPatchAttemptProps {
  itemId: string
  attemptId: string
  body: IUpdateAttemptBody
}

export type { IPatchAttemptProps }
