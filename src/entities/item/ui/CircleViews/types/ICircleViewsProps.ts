import type { IItemResponse } from '@entities/item/api/useGetItem'

interface ICircleViewsProps {
  data?: Pick<IItemResponse['summary'], 'statusCounts'>
  className?: string
  isLoading?: boolean
  variant?: 'big' | 'small'
}

export type { ICircleViewsProps }
