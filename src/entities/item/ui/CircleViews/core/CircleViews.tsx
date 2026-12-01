'use client'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { cn } from '@shared/functions/utility/cn'
import { Skeleton } from '@shared/ui/Skeleton'
import { Text } from '@shared/ui/Text'
import { Fragment } from 'react'
import { useCircleViews } from './useCircleViews'
import st from './CircleViews.module.scss'
import type { ICircleViewsProps } from '../types/ICircleViewsProps'

const CircleViews = (props: ICircleViewsProps) => {
  const text = useEntitiesText()
  const {
    className,
    variant,
    isLoading,
    isDistributionVisible,
    circleGradient,
    segments,
    total,
  } = useCircleViews(props)

  return (
    <figure className={cn(st.root, st[`root_${variant}`], className)}>
      <Text className={st.caption} render={<figcaption />} weight={700}>
        {isLoading ? (
          <Text className={st.visuallyHidden} render={<span />}>
            {text.item.circleViews.loading}
          </Text>
        ) : (
          <span title={text.item.circleViews.total({ count: total })}>
            {total}
          </span>
        )}
      </Text>
      {isLoading ? (
        <Skeleton className={st.circle} />
      ) : (
        <div
          className={st.circle}
          style={{ backgroundImage: circleGradient }}
        />
      )}
      {isDistributionVisible && (
        <dl className={st.visuallyHidden}>
          {segments.map(({ status, count }) => (
            <Fragment key={status}>
              <Text render={<dt />}>{text.userItem.status[status]}</Text>
              <Text render={<dd />}>{count}</Text>
            </Fragment>
          ))}
        </dl>
      )}
    </figure>
  )
}

export { CircleViews }
