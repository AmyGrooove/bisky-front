'use client'

import Link from 'next/link'

import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Attachment } from '@shared/ui/Attachment'
import { Badge } from '@shared/ui/Badge'
import { Button } from '@shared/ui/Button'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import type { IItemCardProps } from '../types/IItemCardProps'
import { useItemCard } from './useItemCard'
import st from './ItemCard.module.scss'

const ItemCard = (props: IItemCardProps) => {
  const {
    className,
    data,
    href,
    variant,
    title,
    badgeSize,
    rating,
    status,
    episodeProgress,
    editIcon,
    handleEdit,
    text,
  } = useItemCard(props)

  return (
    <div className={cn(st.root, st[`root_${variant}`], className)}>
      <div
        className={cn(st.main, {
          [st.main_withPoster]: !isNil(data.posterUrl),
        })}
      >
        <Attachment className={st.poster} src={data.posterUrl} />
        {!isNil(rating) && (
          <Badge className={st.rating} size={badgeSize} variant="secondary">
            <Icon name="star" size={12} />
            {rating}
          </Badge>
        )}
        <Text
          className={st.title}
          maxLines={2}
          render={
            isNil(href) ? undefined : <Link className={st.link} href={href} />
          }
        >
          {title}
        </Text>
        <Button
          className={st.edit}
          onClick={handleEdit}
          size="small"
          variant={variant === 'big' ? 'secondary' : 'ghost'}
        >
          <Icon name={editIcon} size={16} />
        </Button>
      </div>
      <div className={st.badges}>
        {!isNil(episodeProgress) && (
          <Badge size={badgeSize}>{episodeProgress}</Badge>
        )}
        {!isNil(status) && (
          <Badge size={badgeSize} variant="secondary">
            {text.userItem.status[status]}
          </Badge>
        )}
        {!isNil(data.repeatCount) && (
          <Badge size={badgeSize} variant="secondary">
            <Icon name="history" size={12} />
            {data.repeatCount}
          </Badge>
        )}
        {!isNil(data.relation) && (
          <Badge size={badgeSize} variant="outlined">
            {data.relation}
          </Badge>
        )}
      </div>
    </div>
  )
}

export { ItemCard }
