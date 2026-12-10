'use client'

import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Skeleton } from '@shared/ui/Skeleton'
import { Text } from '@shared/ui/Text'
import { useCircleViews } from './useCircleViews'
import st from './CircleViews.module.scss'
import type { ICircleViewsProps } from '../types/ICircleViewsProps'

const CircleViews = (props: ICircleViewsProps) => {
  const { className, variant, isLoading, circleStyle, total, text } =
    useCircleViews(props)

  return (
    <figure className={cn(st.root, st[`root_${variant}`], className)}>
      <Text className={st.caption} render={<figcaption />}>
        {!isLoading && (
          <span title={text.item.circleViews.total({ count: total })}>
            {total}
          </span>
        )}
      </Text>
      {isLoading ? (
        <Skeleton className={st.circle} />
      ) : (
        <div
          className={cn(st.circle, {
            [st.circle_distribution]: !isNil(circleStyle),
          })}
          style={circleStyle}
        />
      )}
    </figure>
  )
}

export { CircleViews }
