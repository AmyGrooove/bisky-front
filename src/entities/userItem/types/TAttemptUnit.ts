import type { TUnit } from '@entities/shared/types/TUnit'

type TAttemptUnit = Extract<TUnit, 'minute' | 'percent' | 'episode'>

export type { TAttemptUnit }
