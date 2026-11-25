'use client'

import { AuthorBadge } from '@entities/user/ui/AuthorBadge'
import { cn } from '@shared/functions/utility/cn'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import { useFactCard } from './useFactCard'
import st from './FactCard.module.scss'
import type { IFactCardProps } from '../types/IFactCardProps'

const FactCard = (props: IFactCardProps) => {
  const {
    author,
    authorVariant,
    className,
    content,
    fontSize,
    isBig,
    isTextMissing,
    language,
  } = useFactCard(props)

  if (isTextMissing) {
    return null
  }

  return (
    <article className={cn(st.root, className, { [st.root_big]: isBig })}>
      <div className={st.content}>
        {isBig && (
          <span className={st.illustration}>
            <Icon name="info" size={24} />
          </span>
        )}
        <Text
          className={st.text}
          fontSize={fontSize}
          render={<p lang={language} />}
        >
          {content}
        </Text>
      </div>
      <AuthorBadge data={author} variant={authorVariant} />
    </article>
  )
}

export { FactCard }
