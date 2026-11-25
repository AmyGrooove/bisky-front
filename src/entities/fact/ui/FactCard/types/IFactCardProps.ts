import type { IRandomFactResponse } from '@entities/fact/api/useGetRandomFact'
import type { IFact } from '@entities/fact/types/IFact'

interface IFactCardProps {
  data: {
    text: IRandomFactResponse['text'] | IFact['text']
    author: Pick<
      NonNullable<IRandomFactResponse['author']>,
      'displayName' | 'avatarUrl' | 'userId'
    > | null
  }

  className?: string
  variant?: 'big' | 'small'
}

export type { IFactCardProps }
