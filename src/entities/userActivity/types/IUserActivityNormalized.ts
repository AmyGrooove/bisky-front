import type { IUserActivity } from './IUserActivity'
import type { TUserActivityType } from './TUserActivityType'

interface IUserActivityNormalized<TType extends TUserActivityType> extends Pick<
  IUserActivity<TType>,
  'type' | 'payload' | 'createdAt'
> {
  userActivityId: string
  userId: string
}

type TUserActivityNormalized = {
  [TType in TUserActivityType]: IUserActivityNormalized<TType>
}[TUserActivityType]

export type { IUserActivityNormalized, TUserActivityNormalized }
