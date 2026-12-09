import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import type { CSSProperties } from 'react'
import type { ICircleViewsProps } from '../types/ICircleViewsProps'

const useCircleViews = (props: ICircleViewsProps) => {
  const { data, className, isLoading = false, variant = 'big' } = props
  const text = useEntitiesText()

  const {
    planned = 0,
    inProgress = 0,
    onHold = 0,
    completed = 0,
    dropped = 0,
  } = data?.statusCounts ?? {}

  const total = planned + inProgress + onHold + completed + dropped
  const caption = text.item.circleViews.total({ count: total })
  const circleStyle:
    (CSSProperties & Record<`--${string}`, string>) | undefined =
    !isLoading && total > 0
      ? {
          '--planned-end': `${(planned / total) * 100}%`,
          '--in-progress-end': `${((planned + inProgress) / total) * 100}%`,
          '--on-hold-end': `${((planned + inProgress + onHold) / total) * 100}%`,
          '--completed-end': `${((planned + inProgress + onHold + completed) / total) * 100}%`,
        }
      : undefined

  return {
    className,
    variant,
    isLoading,
    circleStyle,
    total,
    caption,
  }
}

export { useCircleViews }
