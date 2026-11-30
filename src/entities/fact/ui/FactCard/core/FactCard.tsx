'use client'

import { PUBLIC_IMAGES } from '@entities/shared/static/PUBLIC_IMAGES'
import { AuthorBadge } from '@entities/user/ui/AuthorBadge'
import { cn } from '@shared/functions/utility/cn'
import { Attachment } from '@shared/ui/Attachment'
import { Text } from '@shared/ui/Text'
import { useFactCard } from './useFactCard'
import st from './FactCard.module.scss'
import type { IFactCardProps } from '../types/IFactCardProps'
import { isNil } from '@shared/functions/checks/isNil'

const FactCard = (props: IFactCardProps) => {
  const { data, className, variant } = useFactCard(props)

  if (isNil(data)) {
    return null
  }

  return (
    <div className={cn(st.root, st[`root_${variant}`], className)}>
      <div className={st.content}>
        {variant === 'big' && (
          <Attachment
            className={st.image}
            src={PUBLIC_IMAGES.images.biskyLook}
          />
        )}
        <Text className={st.text}>{data.text}</Text>
      </div>
      <div className={st.description}>
        <AuthorBadge
          data={data.author}
          variant={variant === 'big' ? 'medium' : 'small'}
        />
      </div>
    </div>
  )
}

export { FactCard }
