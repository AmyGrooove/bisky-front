'use client'

import { cn } from '@shared/functions/utility/cn'
import { Skeleton } from '@shared/ui/Skeleton'
import { Text } from '@shared/ui/Text'
import { Fragment } from 'react'
import { useCircleViews } from './useCircleViews'
import st from './CircleViews.module.scss'
import type { ICircleViewsProps } from '../types/ICircleViewsProps'

const CircleViews = (props: ICircleViewsProps) => {
  const {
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
  } = useCircleViews(props)

  return (
    <figure className={cn(st.root, st[`root_${variant}`], className)}>
      <Text
        className={st.caption}
        fontSize={fontSize}
        render={<figcaption />}
        weight={700}
      >
        <Text className={st.visuallyHidden} render={<span />}>
          {isLoading ? loadingLabel : `${totalLabel}: `}
        </Text>
        {!isLoading && total}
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
          {segments.map(({ label, count }) => (
            <Fragment key={label}>
              <Text render={<dt />}>{label}</Text>
              <Text render={<dd />}>{count}</Text>
            </Fragment>
          ))}
        </dl>
      )}
    </figure>
  )
}

export { CircleViews }
