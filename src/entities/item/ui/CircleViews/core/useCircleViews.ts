import type { ICircleViewsProps } from '../types/ICircleViewsProps'

const useCircleViews = (props: ICircleViewsProps) => {
  const { data, className, isLoading = false, variant = 'big' } = props

  const {
    planned = 0,
    inProgress = 0,
    onHold = 0,
    completed = 0,
    dropped = 0,
  } = data?.statusCounts ?? {}

  const segments = [
    {
      status: 'planned' as const,
      count: planned,
      color: '--color-accent-light',
    },
    {
      status: 'inProgress' as const,
      count: inProgress,
      color: '--color-specific-alpha',
    },
    {
      status: 'onHold' as const,
      count: onHold,
      color: '--color-system-warning',
    },
    {
      status: 'completed' as const,
      count: completed,
      color: '--color-system-success',
    },
    {
      status: 'dropped' as const,
      count: dropped,
      color: '--color-system-error',
    },
  ]
  const total = planned + inProgress + onHold + completed + dropped
  const isDistributionVisible = !isLoading && total > 0

  let circleGradient: string | undefined

  if (isDistributionVisible) {
    let countBefore = 0
    const stops = segments
      .filter((segment) => {
        const { count } = segment
        return count > 0
      })
      .map((segment) => {
        const { color, count } = segment
        const start = (countBefore / total) * 100
        countBefore += count
        const end = (countBefore / total) * 100

        return `var(${color}) ${start}%, var(${color}) ${end}%`
      })

    circleGradient = `conic-gradient(${stops.join(', ')})`
  }

  return {
    className,
    variant,
    isLoading,
    isDistributionVisible,
    circleGradient,
    segments,
    total,
  }
}

export { useCircleViews }
