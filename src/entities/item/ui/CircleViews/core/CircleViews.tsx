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

  const caption = isLoading
    ? text.item.circleViews.loading
    : text.item.circleViews.total({ count: total })

  return (
    <figure className={cn(st.root, st[`root_${variant}`], className)}>
      <Text
        className={st.caption}
        fontSize={variant === 'small' ? 24 : 40}
        render={<figcaption />}
        weight={700}
      >
        <Text className={st.visuallyHidden} render={<span />}>
          {caption}
        </Text>
        {!isLoading && <span title={caption}>{total}</span>}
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
          {segments.map((segment) => {
            const { status, count } = segment

            return (
              <Fragment key={status}>
                <Text render={<dt />}>{text.userItem.status[status]}</Text>
                <Text render={<dd />}>{count}</Text>
              </Fragment>
            )
          })}
        </dl>
      )}
    </figure>
  )
}

export { CircleViews }
