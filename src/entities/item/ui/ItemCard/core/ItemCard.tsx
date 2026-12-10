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
  const { className, href, variant, title, posterUrl, badges, edit, text } =
    useItemCard(props)

  const badgeSize = variant === 'big' ? 'medium' : 'small'

  return (
    <div className={cn(st.root, st[`root_${variant}`], className)}>
      <div className={st.main}>
        <div
          className={cn(st.frame, { [st.frame_withPoster]: !isNil(posterUrl) })}
        >
          <Attachment className={st.poster} src={posterUrl} />
          {!isNil(href) && <Link className={st.link} href={href} />}
          {!isNil(badges.rating) && (
            <Badge className={st.rating} size={badgeSize} variant="secondary">
              <Icon name="star" size={12} />
              <Text className={st.badgeText} render={<span />}>
                {badges.rating}
              </Text>
            </Badge>
          )}
        </div>
        <div className={st.caption}>
          <Text className={st.title} maxLines={2}>
            {title}
          </Text>
          <Button
            className={st.edit}
            onClick={edit.onClick}
            size="small"
            variant={variant === 'big' ? 'secondary' : 'ghost'}
          >
            <Icon name={edit.icon} size={16} />
          </Button>
        </div>
      </div>
      <div className={st.badges}>
        {!isNil(badges.episodeProgress) && (
          <Badge size={badgeSize}>
            <Text className={st.badgeText} render={<span />}>
              {badges.episodeProgress}
            </Text>
          </Badge>
        )}
        {!isNil(badges.status) && (
          <Badge size={badgeSize} variant="secondary">
            <Text className={st.badgeText} render={<span />}>
              {text.userItem.status[badges.status]}
            </Text>
          </Badge>
        )}
        {!isNil(badges.repeatCount) && (
          <Badge size={badgeSize} variant="secondary">
            <Icon name="history" size={12} />
            <Text className={st.badgeText} render={<span />}>
              {badges.repeatCount}
            </Text>
          </Badge>
        )}
        {!isNil(badges.relation) && (
          <Badge size={badgeSize} variant="outlined">
            <Text className={st.badgeText} render={<span />}>
              {badges.relation}
            </Text>
          </Badge>
        )}
      </div>
    </div>
  )
}

export { ItemCard }
