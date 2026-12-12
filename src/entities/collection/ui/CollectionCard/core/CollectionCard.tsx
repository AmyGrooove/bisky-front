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
    badgeSize,
    data,
    averageRating,
    className,
    href,
    text,
    title,
    variant,
    viewerRating,
  } = useCollectionCard(props)

  return (
    <article className={cn(st.root, st[`root_${variant}`], className)}>
      <div className={st.frame}>
        <Attachment className={st.poster} src={data.posterUrl} />
        <div className={st.metadata}>
          {!isNil(averageRating) && (
            <Badge size={badgeSize} variant="secondary">
              <Icon name="star" size={12} />
              {averageRating}
            </Badge>
          )}
          <AuthorBadge
            data={authorData}
            className={st.author}
            variant={badgeSize}
          />
          {isNil(authorData) && !isNil(data.author) && (
            <Text className={st.authorName} maxLines={1}>
              {data.author.displayName}
            </Text>
          )}
        </div>
        <div className={st.caption}>
          <Text
            className={st.title}
            maxLines={2}
            render={
              isNil(href) ? undefined : <Link className={st.link} href={href} />
            }
          >
            {title}
          </Text>
          <Text className={st.count}>
            {text.collection.card.itemCount({ count: data.summary.itemCount })}
          </Text>
        </div>
      </div>
      {!isNil(viewerRating) && (
        <Badge className={st.viewerRating} size={badgeSize} variant="outlined">
          {text.collection.card.viewerRating({ rating: viewerRating })}
        </Badge>
      )}
    </article>
  )
}

export { CollectionCard }
