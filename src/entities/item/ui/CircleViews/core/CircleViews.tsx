'use client'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { cn } from '@shared/functions/utility/cn'
import { Skeleton } from '@shared/ui/Skeleton'
import { Text } from '@shared/ui/Text'
import { useCircleViews } from './useCircleViews'
import st from './CircleViews.module.scss'
import type { ICircleViewsProps } from '../types/ICircleViewsProps'

const CircleViews = (props: ICircleViewsProps) => {
  const text = useEntitiesText()
  const { className, variant, isLoading, circleGradient, total } =
    useCircleViews(props)

  const caption = text.item.circleViews.total({ count: total })

  return (
    <figure className={cn(st.root, st[`root_${variant}`], className)}>
      <Text className={st.caption} render={<figcaption />}>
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
    </figure>
  )
}

export { CircleViews }
