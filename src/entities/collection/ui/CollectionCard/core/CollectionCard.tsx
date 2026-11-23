'use client'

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
  const {
    authorData,
    authorName,
    averageRating,
    badgeSize,
    className,
    href,
    isBig,
    itemCountText,
    labels,
    posterUrl,
    title,
    variant,
    viewerRating,
  } = useCollectionCard(props)

  return (
    <article className={cn(st.root, st[`root_${variant}`], className)}>
      <div className={st.frame}>
        {isNil(posterUrl) ? (
          <div className={st.placeholder}>
            <Icon name="imageOff" size={32} />
          </div>
        ) : (
          <Attachment className={st.poster} src={posterUrl} />
        )}
        <div className={st.metadata}>
          {!isNil(averageRating) && (
            <Badge size={badgeSize} variant="secondary">
              <Icon name="star" size={12} />
              <Text fontSize={12} render={<span />}>
                <Text className={st.accessibleLabel} render={<span />}>
                  {labels.averageRating}{' '}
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
            <Text className={st.author} fontSize={12}>
              {authorName}
            </Text>
          ) : null}
        </div>
        <div className={st.caption}>
          <Text
            className={st.title}
            fontSize={isBig ? 24 : 12}
            maxLines={2}
            weight={700}
          >
            {isNil(href) ? (
              title
            ) : (
              <Link className={st.link} href={href}>
                {title}
              </Link>
            )}
          </Text>
          <Text className={st.count} fontSize={12}>
            {itemCountText}
          </Text>
        </div>
      </div>
      {!isNil(viewerRating) && (
        <Badge className={st.viewerRating} size={badgeSize} variant="outlined">
          <Text fontSize={12} render={<span />}>
            {labels.viewerRating} {viewerRating}
          </Text>
        </Badge>
      )}
    </article>
  )
}

export { CollectionCard }
