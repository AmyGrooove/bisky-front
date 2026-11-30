import type { IItemStatsNormalized } from '@entities/itemStats/types/IItemStatsNormalized'

interface ICircleViewsProps {
  data?: Pick<IItemStatsNormalized, 'statusCounts'>
  className?: string
  isLoading?: boolean
  variant?: 'big' | 'small'
}

export type { ICircleViewsProps }
