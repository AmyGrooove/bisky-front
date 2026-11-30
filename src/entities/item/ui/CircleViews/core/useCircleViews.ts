import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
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

  const { status } = ENTITIES_DICTIONARY.userItem
  const segments = [
    { label: status.planned, count: planned, color: '--color-accent-light' },
    {
      label: status.inProgress,
      count: inProgress,
      color: '--color-specific-alpha',
    },
    { label: status.onHold, count: onHold, color: '--color-system-warning' },
    {
      label: status.completed,
      count: completed,
      color: '--color-system-success',
    },
    { label: status.dropped, count: dropped, color: '--color-system-error' },
  ]
  const total = planned + inProgress + onHold + completed + dropped
  const isDistributionVisible = !isLoading && total > 0

  let circleGradient: string | undefined

  if (isDistributionVisible) {
    let countBefore = 0
    const stops = segments
      .filter(({ count }) => count > 0)
      .map((segment) => {
        const { color, count } = segment
        const start = (countBefore / total) * 100
        countBefore += count
        const end = (countBefore / total) * 100

        return `var(${color}) ${start}%, var(${color}) ${end}%`
      })

    circleGradient = `conic-gradient(${stops.join(', ')})`
  }

  const { loading: loadingLabel, total: totalLabel } =
    ENTITIES_DICTIONARY.item.circleViews

  return {
    className,
    variant,
    isLoading,
    isDistributionVisible,
    circleGradient,
    segments,
    total,
    loadingLabel,
    totalLabel,
  }
}

export { useCircleViews }
