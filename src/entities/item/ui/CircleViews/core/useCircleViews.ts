import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import type { TTextFontSize } from '@shared/ui/Text'
import type { ICircleViewsProps } from '../types/ICircleViewsProps'

const useCircleViews = (props: ICircleViewsProps) => {
  const { statusCounts, className, isLoading = false, variant = 'big' } = props
  const {
    planned = 0,
    inProgress = 0,
    onHold = 0,
    completed = 0,
    dropped = 0,
  } = statusCounts ?? {}

  const { status } = DICTIONARY.userItem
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

  const fontSize: TTextFontSize = variant === 'big' ? 40 : 24
  const { loading: loadingLabel, total: totalLabel } =
    DICTIONARY.item.circleViews

  return {
    className,
    variant,
    fontSize,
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
