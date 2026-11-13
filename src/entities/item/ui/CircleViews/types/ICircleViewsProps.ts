import type { IItemResponse } from '@entities/item/api/useGetItem'

interface ICircleViewsProps extends Partial<
  Pick<IItemResponse['summary'], 'statusCounts'>
> {
  className?: string
  isLoading?: boolean
  variant?: 'big' | 'small'
}

export type { ICircleViewsProps }
