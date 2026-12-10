'use client'

import Link from 'next/link'

import { AuthorBadge } from '@entities/user/ui/AuthorBadge'
import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Attachment } from '@shared/ui/Attachment'
import { Badge } from '@shared/ui/Badge'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import type { ICollectionCardProps } from '../types/ICollectionCardProps'
import { useCollectionCard } from './useCollectionCard'
import st from './CollectionCard.module.scss'

const CollectionCard = (props: ICollectionCardProps) => {
  const {
    authorData,
    authorName,
    averageRating,
    className,
    href,
    itemCount,
    posterUrl,
    text,
    title,
    variant,
    viewerRating,
  } = useCollectionCard(props)

  const badgeSize = variant === 'big' ? 'medium' : 'small'

  return (
    <article className={cn(st.root, st[`root_${variant}`], className)}>
      <div className={st.frame}>
        <Attachment className={st.poster} src={posterUrl} />
        <div className={st.metadata}>
          {!isNil(averageRating) && (
            <Badge size={badgeSize} variant="secondary">
              <Icon name="star" size={12} />
              <Text className={st.badgeText} render={<span />}>
                {averageRating}
              </Text>
            </Badge>
          )}
          {!isNil(authorData) ? (
            <AuthorBadge
              data={authorData}
              className={st.author}
              variant={badgeSize}
            />
          ) : !isNil(authorName) ? (
            <Text className={cn(st.author, st.authorName)}>{authorName}</Text>
          ) : null}
        </div>
        <div className={st.caption}>
          <Text className={st.title}>
            {isNil(href) ? (
              title
            ) : (
              <Link className={st.link} href={href}>
                {title}
              </Link>
            )}
          </Text>
          <Text className={st.count}>
            {text.collection.card.itemCount({ count: itemCount })}
          </Text>
        </div>
      </div>
      {!isNil(viewerRating) && (
        <Badge className={st.viewerRating} size={badgeSize} variant="outlined">
          <Text className={st.badgeText} render={<span />}>
            {text.collection.card.viewerRating({ rating: viewerRating })}
          </Text>
        </Badge>
      )}
    </article>
  )
}

export { CollectionCard }
