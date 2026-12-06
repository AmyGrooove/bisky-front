'use client'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { AuthorBadge } from '@entities/user/ui/AuthorBadge'
import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Attachment } from '@shared/ui/Attachment'
import { Badge } from '@shared/ui/Badge'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import Link from 'next/link'
import { useCollectionCard } from './useCollectionCard'
import st from './CollectionCard.module.scss'
import type { ICollectionCardProps } from '../types/ICollectionCardProps'

const CollectionCard = (props: ICollectionCardProps) => {
  const text = useEntitiesText()
  const {
    authorData,
    authorName,
    averageRating,
    badgeSize,
    className,
    href,
    itemCount,
    posterUrl,
    title: collectionTitle,
    variant,
    viewerRating,
  } = useCollectionCard(props)

  const title = collectionTitle ?? text.collection.card.untitled

  return (
    <article className={cn(st.root, st[`root_${variant}`], className)}>
      <div className={st.frame}>
        <Attachment className={st.poster} src={posterUrl} />
        <div className={st.metadata}>
          {!isNil(averageRating) && (
            <Badge size={badgeSize} variant="secondary">
              <Icon name="star" size={12} />
              <Text className={st.badgeText} render={<span />}>
                <Text className={st.accessibleLabel} render={<span />}>
                  {text.collection.card.averageRating}
                </Text>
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
            {text.collection.card.viewerRating} {viewerRating}
          </Text>
        </Badge>
      )}
    </article>
  )
}

export { CollectionCard }
