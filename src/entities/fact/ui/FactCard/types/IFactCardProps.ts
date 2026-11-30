import type { IFactNormalized } from '@entities/fact/types/IFactNormalized'

interface IFactCardProps {
  data: {
    text: IFactNormalized['text']
    author: Pick<
      NonNullable<IFactNormalized['author']>,
      'displayName' | 'avatarUrl' | 'userId'
    > | null
  } | null

  className?: string
  variant?: 'big' | 'small'
}

export type { IFactCardProps }
