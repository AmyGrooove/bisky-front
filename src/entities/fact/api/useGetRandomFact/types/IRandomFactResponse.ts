import type { IFactNormalized } from '@entities/fact/types/IFactNormalized'

type TRandomFactResponse = Pick<IFactNormalized, 'factId' | 'text' | 'author'>

export type { TRandomFactResponse as IRandomFactResponse }
